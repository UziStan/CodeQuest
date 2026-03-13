"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { motion } from "motion/react";

export function ParentSignupForm() {
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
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
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            role: "parent",
            display_name: displayName,
          },
          emailRedirectTo: `${window.location.origin}/api/auth/callback?next=/onboarding/link-child`,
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
        <div className="text-6xl mb-2">✅</div>
        <h2 className="text-2xl font-display font-bold">Almost There!</h2>
        <p className="text-muted-foreground font-body">
          Check your email at{" "}
          <span className="font-semibold text-foreground">{email}</span>{" "}
          for a verification link.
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
        <h1 className="text-3xl font-display font-bold">Parent Account</h1>
        <p className="text-muted-foreground font-body mt-1">
          Set up your account to monitor your child&apos;s progress 📊
        </p>
      </div>

      <Input
        id="displayName"
        label="Your name"
        placeholder="e.g. Mom, Dad, Guardian"
        value={displayName}
        onChange={(e) => setDisplayName(e.target.value)}
        required
      />

      <Input
        id="email"
        label="Email"
        type="email"
        placeholder="your@email.com"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <Input
        id="password"
        label="Password"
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
        Create Parent Account
      </Button>
    </form>
  );
}
