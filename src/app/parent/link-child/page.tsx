"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { UserPlus, CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LinkChildPage() {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [childName, setChildName] = useState("");
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/login");
        return;
      }

      const { data: childProfile, error: lookupError } = await supabase
        .rpc("find_child_by_email", { child_email: email.trim().toLowerCase() });

      if (lookupError || !childProfile) {
        setError(
          "No kid account found with that email. Make sure your child has signed up first."
        );
        setIsLoading(false);
        return;
      }

      const { data: existing } = await supabase
        .from("parent_child_links")
        .select("id")
        .eq("parent_id", user.id)
        .eq("child_id", childProfile.id)
        .maybeSingle();

      if (existing) {
        setError("This child is already linked to your account.");
        setIsLoading(false);
        return;
      }

      const { error: linkError } = await supabase
        .from("parent_child_links")
        .insert({
          parent_id: user.id,
          child_id: childProfile.id,
          consent_given_at: new Date().toISOString(),
          consent_method: "parent_link_flow",
        });

      if (linkError) {
        setError("Failed to link child account. Please try again.");
        setIsLoading(false);
        return;
      }

      setChildName(childProfile.display_name || "your child");
      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto mt-8">
        <motion.div
          className="bg-card rounded-3xl border border-border shadow-xl p-8 text-center space-y-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
          >
            <CheckCircle className="w-16 h-16 text-success mx-auto" />
          </motion.div>
          <div>
            <h1 className="text-2xl font-display font-bold">Child Linked!</h1>
            <p className="text-muted-foreground font-body mt-2">
              {childName}&apos;s account is now connected. You can view their
              progress from your dashboard.
            </p>
          </div>
          <div className="flex gap-3">
            <Button
              variant="outline"
              size="lg"
              className="flex-1"
              onClick={() => {
                setSuccess(false);
                setEmail("");
                setChildName("");
              }}
            >
              <UserPlus className="w-4 h-4" />
              Link Another
            </Button>
            <Link href="/parent/dashboard" className="flex-1">
              <Button size="lg" className="w-full">
                Go to Dashboard
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto mt-8">
      <motion.div
        className="bg-card rounded-3xl border border-border shadow-xl p-8 space-y-5"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="text-center mb-2">
          <h1 className="text-3xl font-display font-bold">Link a Child</h1>
          <p className="text-muted-foreground font-body mt-1">
            Enter your child&apos;s account email to connect their progress to
            your dashboard.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            id="child-email"
            label="Child's Email"
            type="email"
            placeholder="child@email.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <AnimatePresence>
            {error && (
              <motion.p
                className="text-destructive text-sm font-medium bg-destructive/10 p-3 rounded-xl"
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          <Button
            type="submit"
            size="lg"
            className="w-full"
            isLoading={isLoading}
          >
            <UserPlus className="w-4 h-4" />
            Link Child Account
          </Button>
        </form>

        <Link
          href="/parent/dashboard"
          className="flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors font-body"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Dashboard
        </Link>
      </motion.div>
    </div>
  );
}
