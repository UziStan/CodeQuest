"use client";

import { useEffect, useState, useCallback } from "react";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/providers/auth-provider";
import { useGamification } from "@/providers/gamification-provider";
import { useSound } from "@/providers/sound-provider";
import { InstructionsPanel } from "@/components/editor/instructions-panel";
import { ExerciseRenderer, isCodeExercise } from "@/components/exercises/exercise-renderer";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, ArrowRight, CheckCircle2, PartyPopper } from "lucide-react";
import type { Lesson, Exercise } from "@/types/database";

export default function LessonPage() {
  const params = useParams();
  const courseSlug = params.courseId as string;
  const lessonSlug = params.lessonId as string;
  const { profile } = useAuth();
  const { awardXP } = useGamification();
  const { playSound } = useSound();

  const [lesson, setLesson] = useState<Lesson | null>(null);
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [lessonComplete, setLessonComplete] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  const currentExercise = exercises[currentExerciseIndex];

  useEffect(() => {
    async function fetchLesson() {
      const { data: courseData } = await supabase
        .from("courses")
        .select("id, language")
        .eq("slug", courseSlug)
        .single();

      if (!courseData) return;

      const { data: lessonData } = await supabase
        .from("lessons")
        .select("*")
        .eq("course_id", courseData.id)
        .eq("slug", lessonSlug)
        .single();

      if (lessonData) {
        setLesson(lessonData);

        const { data: exerciseData } = await supabase
          .from("exercises")
          .select("*")
          .eq("lesson_id", lessonData.id)
          .order("sort_order");

        if (exerciseData) {
          setExercises(exerciseData);
        }
      }
      setIsLoading(false);
    }

    fetchLesson();
  }, [supabase, courseSlug, lessonSlug]);

  const handleExerciseComplete = useCallback(
    async (correct: boolean) => {
      if (!correct || !currentExercise || !profile) return;

      setIsCompleted(true);

      await awardXP({
        source: "exercise",
        amount: currentExercise.xp_reward,
        multiplier: profile.streak_count >= 3 ? 1.5 : 1,
        hint_penalty: hintsUsed * currentExercise.hint_xp_cost,
      });

      await supabase.from("progress").upsert({
        user_id: profile.id,
        course_id: lesson?.course_id,
        lesson_id: lesson?.id,
        exercise_id: currentExercise.id,
        status: "completed",
        score: 100,
        attempts: 1,
        hints_used: hintsUsed,
        xp_earned: currentExercise.xp_reward,
        completed_at: new Date().toISOString(),
      });
    },
    [currentExercise, profile, lesson, hintsUsed, awardXP, supabase]
  );

  const handleNextExercise = useCallback(() => {
    if (currentExerciseIndex < exercises.length - 1) {
      const nextIndex = currentExerciseIndex + 1;
      setCurrentExerciseIndex(nextIndex);
      setHintsUsed(0);
      setIsCompleted(false);
    } else {
      setLessonComplete(true);
      playSound("level-up");
    }
  }, [currentExerciseIndex, exercises, playSound]);

  const handleUseHint = useCallback(() => {
    setHintsUsed((prev) => prev + 1);
    playSound("hint");
  }, [playSound]);

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto space-y-6">
        <Skeleton className="h-8 w-48" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Skeleton className="h-96" />
          <Skeleton className="h-96" />
        </div>
      </div>
    );
  }

  if (!lesson || exercises.length === 0) {
    return (
      <div className="text-center py-16">
        <span className="text-6xl mb-4 block">📝</span>
        <h2 className="text-2xl font-display font-bold mb-2">Lesson not found</h2>
        <Link href={`/courses/${courseSlug}`}>
          <Button variant="ghost">Back to Course</Button>
        </Link>
      </div>
    );
  }

  if (lessonComplete) {
    return (
      <motion.div
        className="max-w-lg mx-auto text-center py-16"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <motion.div
          className="text-8xl mb-6"
          animate={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <PartyPopper className="w-20 h-20 mx-auto text-secondary" />
        </motion.div>
        <h1 className="text-4xl font-display font-bold mb-3">
          Lesson Complete! 🎉
        </h1>
        <p className="text-lg text-muted-foreground font-body mb-4">
          You finished <span className="font-bold text-foreground">{lesson.title}</span>
        </p>
        <p className="text-2xl font-display font-bold text-secondary mb-8">
          +{lesson.xp_reward} XP earned!
        </p>
        <div className="flex gap-3 justify-center">
          <Link href={`/courses/${courseSlug}`}>
            <Button variant="outline" size="lg">Back to Course</Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg">Dashboard</Button>
          </Link>
        </div>
      </motion.div>
    );
  }

  const isCode = isCodeExercise(currentExercise.type);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link
          href={`/courses/${courseSlug}`}
          className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground font-display font-semibold transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          {lesson.title}
        </Link>
        <span className="text-sm font-display font-bold text-muted-foreground">
          Exercise {currentExerciseIndex + 1} of {exercises.length}
        </span>
      </div>

      {/* Exercise progress dots */}
      <div className="flex gap-2 mb-6">
        {exercises.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full transition-colors ${
              i < currentExerciseIndex
                ? "bg-success"
                : i === currentExerciseIndex
                ? "bg-primary"
                : "bg-muted"
            }`}
          />
        ))}
      </div>

      {/* Main layout — 2-column for code exercises, stacked for puzzles */}
      <div className={isCode ? "grid grid-cols-1 lg:grid-cols-2 gap-6" : "space-y-6"}>
        {/* Instructions + hints */}
        <div className="space-y-4">
          <InstructionsPanel
            instructions={currentExercise.instructions_md}
            hints={currentExercise.hints_json}
            hintXPCost={currentExercise.hint_xp_cost}
            onUseHint={handleUseHint}
            hintsUsed={hintsUsed}
          />

          {/* Mascot encouragement */}
          <motion.div
            className="flex items-center gap-3 bg-muted/50 rounded-xl p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <span className="text-3xl">🤖</span>
            <p className="text-sm font-body text-muted-foreground">
              {isCompleted
                ? "Amazing job! You nailed it! 🌟"
                : "Take your time and read carefully. You've got this!"}
            </p>
          </motion.div>
        </div>

        {/* Exercise area */}
        <div className="space-y-4">
          <ExerciseRenderer
            key={currentExercise.id}
            exercise={currentExercise}
            onComplete={handleExerciseComplete}
            isCompleted={isCompleted}
          />

          {/* Success overlay */}
          <AnimatePresence>
            {isCompleted && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center justify-between bg-success/10 border border-success/30 rounded-xl p-4"
              >
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-6 h-6 text-success" />
                  <div>
                    <p className="font-display font-bold text-success">Correct!</p>
                    <p className="text-xs text-muted-foreground font-body">
                      +{currentExercise.xp_reward} XP
                    </p>
                  </div>
                </div>
                <Button size="md" onClick={handleNextExercise}>
                  {currentExerciseIndex < exercises.length - 1 ? (
                    <>
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </>
                  ) : (
                    "Finish Lesson"
                  )}
                </Button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
