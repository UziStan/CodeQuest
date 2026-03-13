"use client";

import { motion } from "motion/react";
import Link from "next/link";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-background bg-themed p-6">
      {/* Logo */}
      <Link href="/" className="mb-8 flex items-center gap-2 group">
        <span className="text-3xl group-hover:animate-wiggle">🚀</span>
        <span className="text-2xl font-display font-bold text-foreground">
          CodeQuest
        </span>
      </Link>

      {/* Card container */}
      <motion.div
        className="w-full max-w-md"
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <div className="bg-card rounded-3xl border border-border shadow-xl p-8">
          {children}
        </div>
      </motion.div>

      {/* Floating mascot */}
      <motion.div
        className="mt-6 text-4xl select-none"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        🤖
      </motion.div>
    </div>
  );
}
