"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Rocket, Shield } from "lucide-react";

const floatingCode = [
  { text: "let hero = true;", x: "8%", y: "20%", delay: 0, rotate: -6 },
  { text: '<div class="fun">', x: "75%", y: "15%", delay: 0.3, rotate: 4 },
  { text: "if (ready) { go(); }", x: "82%", y: "55%", delay: 0.6, rotate: -3 },
  { text: "print('hello!')", x: "5%", y: "65%", delay: 0.9, rotate: 5 },
  { text: "for i in range(10):", x: "70%", y: "78%", delay: 1.2, rotate: -4 },
];

const mascots = [
  { emoji: "🤖", name: "Byte", x: "18%", y: "40%", delay: 0.2 },
  { emoji: "🦊", name: "Pixel", x: "50%", y: "75%", delay: 0.5 },
  { emoji: "🦉", name: "Loop", x: "78%", y: "35%", delay: 0.8 },
];

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-themed">
      {/* Gradient background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, var(--gradient-hero-start) 0%, var(--gradient-hero-mid) 50%, var(--gradient-hero-end) 100%)",
        }}
      />

      {/* Animated grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }} />

      {/* Floating code snippets */}
      {floatingCode.map((snippet, i) => (
        <motion.div
          key={i}
          className="absolute hidden md:block"
          style={{ left: snippet.x, top: snippet.y }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: snippet.delay + 0.5, duration: 0.6 }}
        >
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
            style={{ rotate: snippet.rotate }}
          >
            <code className="bg-card/80 backdrop-blur-sm text-sm font-mono px-4 py-2 rounded-xl border border-border shadow-lg text-primary whitespace-nowrap">
              {snippet.text}
            </code>
          </motion.div>
        </motion.div>
      ))}

      {/* Floating mascots */}
      {mascots.map((mascot, i) => (
        <motion.div
          key={mascot.name}
          className="absolute hidden lg:flex flex-col items-center"
          style={{ left: mascot.x, top: mascot.y }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            delay: mascot.delay + 0.8,
            type: "spring",
            stiffness: 200,
          }}
        >
          <motion.div
            animate={{ y: [0, -10, 0], rotate: [0, i % 2 === 0 ? 5 : -5, 0] }}
            transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
          >
            <div className="text-6xl mb-1 select-none drop-shadow-lg">{mascot.emoji}</div>
            <span className="text-xs font-display font-bold text-muted-foreground bg-card/60 backdrop-blur-sm px-2 py-0.5 rounded-full">
              {mascot.name}
            </span>
          </motion.div>
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-6"
        >
          <span className="inline-flex items-center gap-2 bg-primary/10 text-primary px-5 py-2 rounded-full text-sm font-display font-bold border border-primary/20">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary" />
            </span>
            Ages 8-12 • Learn by Playing
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-display font-bold leading-[0.95] tracking-tight mb-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="block">Code Your</span>
          <span className="block mt-2">
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                Own Quest
              </span>
              <motion.span
                className="absolute -bottom-2 left-0 w-full h-3 bg-secondary/20 rounded-full -z-0"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.8, duration: 0.4 }}
              />
            </span>
          </span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          className="text-lg sm:text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 font-body leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          Learn to code through{" "}
          <span className="text-primary font-semibold">epic adventures</span>,{" "}
          <span className="text-secondary font-semibold">fun challenges</span>, and{" "}
          <span className="text-accent font-semibold">rewarding quests</span>.
          No experience needed — just curiosity!
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <Link href="/signup/kid">
            <Button size="xl" variant="primary" className="min-w-[220px] text-lg">
              <Rocket className="w-5 h-5" />
              Start Coding Free
            </Button>
          </Link>
          <Link href="/signup/parent">
            <Button size="xl" variant="outline" className="min-w-[220px] text-lg">
              <Shield className="w-5 h-5" />
              I&apos;m a Parent
            </Button>
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.div
          className="mt-12 flex items-center justify-center gap-6 text-muted-foreground"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <div className="flex -space-x-2">
            {["🤖", "🦊", "🦉", "⚡", "⭐"].map((emoji, i) => (
              <div
                key={i}
                className="w-9 h-9 rounded-full bg-muted border-2 border-background flex items-center justify-center text-lg"
              >
                {emoji}
              </div>
            ))}
          </div>
          <p className="text-sm font-body">
            <span className="font-bold text-foreground">2,000+</span> kids
            already on their quest
          </p>
        </motion.div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full"
        >
          <path
            d="M0 120V60C240 20 480 0 720 20C960 40 1200 80 1440 60V120H0Z"
            fill="var(--card)"
          />
        </svg>
      </div>
    </section>
  );
}
