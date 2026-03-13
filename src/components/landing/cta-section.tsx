"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Rocket, Sparkles } from "lucide-react";

export function CTASection() {
  return (
    <section className="py-24 px-6 bg-card relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-secondary/10 rounded-full blur-3xl" />

      <motion.div
        className="relative z-10 max-w-3xl mx-auto text-center"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <motion.div
          className="inline-flex text-6xl mb-6"
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          <Sparkles className="w-16 h-16 text-secondary" />
        </motion.div>

        <h2 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold mb-6 leading-tight">
          Ready to Start
          <br />
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
            Your Quest?
          </span>
        </h2>

        <p className="text-xl text-muted-foreground font-body mb-10 max-w-lg mx-auto leading-relaxed">
          Join thousands of young coders. Free to start, fun forever.
          No credit card needed.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link href="/signup/kid">
            <Button size="xl" variant="primary" className="min-w-[240px] text-lg">
              <Rocket className="w-5 h-5" />
              Start My Quest
            </Button>
          </Link>
        </div>

        <p className="mt-6 text-sm text-muted-foreground font-body">
          Free forever • No ads • COPPA compliant • Parent-approved
        </p>
      </motion.div>
    </section>
  );
}
