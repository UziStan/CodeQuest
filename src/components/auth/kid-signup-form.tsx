"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "motion/react";

export function KidSignupForm() {
  const [displayName, setDisplayName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const router = useRouter();
  const supabase = createClient();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      // Create the kid's account with parent email for verification
      const { error: signUpError } = await supabase.auth.signUp({
        email: parentEmail,
        password,
        options: {
          data: {
            role: "kid",
            display_name: displayName,
          },
          emailRedirectTo: `${window.location.origin}/api/auth/callback?next=/onboarding`,
        },
      });

      if (signUpError) {
        setError(signUpError.message);
        return;
      }

      setSuccess(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  if (success) {
    return (
      <motion.div
        className="text-center py-4 space-y-4"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
      >
        <div className="text-6xl mb-2">📧</div>
        <h2 className="text-2xl font-display font-bold">Check Your Email!</h2>
        <p className="text-muted-foreground font-body">
          We sent a verification link to{" "}
          <span className="font-semibold text-foreground">{parentEmail}</span>.
          <br />
          Ask your parent to click the link to activate your account!
        </p>
        <Button variant="ghost" onClick={() => router.push("/login")}>
          Go to Login
        </Button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="text-center mb-2">
        <h1 className="text-3xl font-display font-bold">Create Your Account</h1>
        <p className="text-muted-foreground font-body mt-1">
          Let&apos;s get you started on your coding quest! 🚀
        </p>
      </div>

      <Input
        id="displayName"
        label="What should we call you?"
        placeholder="Your cool nickname"
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        required
        maxLength={20}
      />

      <Input
        id="parentEmail"
        label="Parent's email"
        type="email"
        placeholder="parent@email.com"
        value={parentEmail}
        onChange={(e) => setParentEmail(e.target.value)}
        required
      />

      <Input
        id="password"
        label="Create a password"
        type="password"
        placeholder="At least 6 characters"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
        minLength={6}
      />

      {error && (
        <motion.p
          className="text-destructive text-sm font-medium bg-destructive/10 p-3 rounded-xl"
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {error}
        </motion.p>
      )}

      <Button type="submit" size="lg" className="w-full" isLoading={isLoading}>
        Start My Quest!
      </Button>

      <p className="text-xs text-muted-foreground text-center font-body">
        By signing up, a parent/guardian must verify the account.
        We comply with COPPA to keep kids safe.
      </p>
    </form>
  );
}
