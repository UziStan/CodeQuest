"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Rocket, Shield } from "lucide-react";

export default function SignupPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-display font-bold">Join the Quest!</h1>
        <p className="text-muted-foreground font-body mt-2">
          Who are you?
        </p>
      </div>

      <div className="space-y-4">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/signup/kid"
            className="flex items-center gap-4 p-5 rounded-2xl border-2 border-border hover:border-primary bg-background transition-all group"
          >
            <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Rocket className="w-7 h-7 text-primary" />
            </div>
            <div>
              <h2 className="text-lg font-display font-bold">I&apos;m a Kid</h2>
              <p className="text-sm text-muted-foreground font-body">
                I want to learn to code!
              </p>
            </div>
          </Link>
        </motion.div>

        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
          <Link
            href="/signup/parent"
            className="flex items-center gap-4 p-5 rounded-2xl border-2 border-border hover:border-secondary bg-background transition-all group"
          >
            <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Shield className="w-7 h-7 text-secondary" />
            </div>
            <div>
              <h2 className="text-lg font-display font-bold">I&apos;m a Parent</h2>
              <p className="text-sm text-muted-foreground font-body">
                I want to set up my child&apos;s account
              </p>
            </div>
          </Link>
        </motion.div>
      </div>

      <p className="text-center text-sm text-muted-foreground font-body">
        Already have an account?{" "}
        <Link href="/login" className="text-primary font-semibold hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
