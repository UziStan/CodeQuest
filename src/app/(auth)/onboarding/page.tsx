"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { createClient } from "@/lib/supabase/client";
import { AgeGradePicker } from "@/components/auth/age-grade-picker";
import { AvatarPicker } from "@/components/auth/avatar-picker";
import { Button } from "@/components/ui/button";
import { GRADE_MAP } from "@/lib/utils/constants";
import type { DifficultyLevel, ThemeChoice } from "@/types/database";
import { Sparkles, TreePine } from "lucide-react";

type Step = "grade" | "avatar" | "theme";

const kidSteps: Step[] = ["grade", "avatar", "theme"];
const parentSteps: Step[] = ["avatar", "theme"];

export default function OnboardingPage() {
  const [role, setRole] = useState<"kid" | "parent" | null>(null);
  const [step, setStep] = useState<Step>("grade");
  const [grade, setGrade] = useState<number | null>(null);
  const [avatarId, setAvatarId] = useState<string | null>(null);
  const [theme, setTheme] = useState<ThemeChoice>("adventure");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  // Detect role on mount
  useEffect(() => {
    async function detectRole() {
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) {
        router.push("/login");
        return;
      }
      const { data: profile } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", user.id)
        .single();

      const userRole = (profile?.role as "kid" | "parent") ?? "kid";
      setRole(userRole);

      // Parents skip age picker
      if (userRole === "parent") {
        setStep("avatar");
      }
    }
    detectRole();
  }, [supabase, router]);

  const steps = role === "parent" ? parentSteps : kidSteps;
  const stepIndex = steps.indexOf(step);

  const handleNext = () => {
    const nextStep = steps[stepIndex + 1];
    if (nextStep) setStep(nextStep);
  };

  const handleBack = () => {
    const prevStep = steps[stepIndex - 1];
    if (prevStep) setStep(prevStep);
  };

  const handleComplete = async () => {
    setIsLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const difficulty: DifficultyLevel =
        (GRADE_MAP[grade ?? 5]?.difficulty as DifficultyLevel) ?? "beginner";

      const updateData: Record<string, unknown> = {
        avatar_id: avatarId ?? "byte",
        theme,
      };

      // Only set grade/difficulty for kids
      if (role === "kid") {
        updateData.grade = grade ?? 5;
        updateData.difficulty_level = difficulty;
      }

      await supabase.from("profiles").update(updateData).eq("id", user.id);

      // Set theme in DOM
      document.documentElement.setAttribute("data-theme", theme);
      localStorage.setItem("codequest-theme", theme);

      if (role === "parent") {
        router.push("/parent/dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch {
      router.push("/dashboard");
    } finally {
      setIsLoading(false);
    }
  };

  const canProceed =
    (step === "grade" && grade !== null) ||
    (step === "avatar" && avatarId !== null) ||
    step === "theme";

  // Wait for role detection
  if (!role) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Progress dots */}
      <div className="flex justify-center gap-2">
        {steps.map((s, i) => (
          <div
            key={s}
            className={`h-2 rounded-full transition-all ${
              i <= stepIndex ? "bg-primary w-8" : "bg-muted w-2"
            }`}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25 }}
        >
          {step === "grade" && (
            <AgeGradePicker selected={grade} onSelect={setGrade} />
          )}

          {step === "avatar" && (
            <AvatarPicker selected={avatarId} onSelect={setAvatarId} />
          )}

          {step === "theme" && (
            <div className="space-y-4">
              <h2 className="text-xl font-display font-bold text-center">
                Choose Your World! 🌍
              </h2>
              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  type="button"
                  onClick={() => setTheme("adventure")}
                  className={`p-5 rounded-2xl border-2 transition-all text-center ${
                    theme === "adventure"
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-border bg-background hover:border-primary/30"
                  }`}
                  whileTap={{ scale: 0.97 }}
                >
                  <TreePine className="w-10 h-10 mx-auto mb-2 text-green-500" />
                  <span className="font-display font-bold block">Adventure</span>
                  <span className="text-xs text-muted-foreground font-body">
                    Forest & nature
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => setTheme("space")}
                  className={`p-5 rounded-2xl border-2 transition-all text-center ${
                    theme === "space"
                      ? "border-primary bg-primary/10 shadow-md"
                      : "border-border bg-background hover:border-primary/30"
                  }`}
                  whileTap={{ scale: 0.97 }}
                >
                  <Sparkles className="w-10 h-10 mx-auto mb-2 text-cyan-400" />
                  <span className="font-display font-bold block">Space</span>
                  <span className="text-xs text-muted-foreground font-body">
                    Stars & galaxies
                  </span>
                </motion.button>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Navigation buttons */}
      <div className="flex gap-3">
        {stepIndex > 0 && (
          <Button variant="outline" size="lg" onClick={handleBack} className="flex-1">
            Back
          </Button>
        )}
        {step !== "theme" ? (
          <Button
            size="lg"
            onClick={handleNext}
            disabled={!canProceed}
            className="flex-1"
          >
            Next
          </Button>
        ) : (
          <Button
            size="lg"
            onClick={handleComplete}
            isLoading={isLoading}
            className="flex-1"
          >
            Let&apos;s Go! 🚀
          </Button>
        )}
      </div>
    </div>
  );
}
