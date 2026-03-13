"use client";

import { motion } from "motion/react";
import { Flame, Snowflake } from "lucide-react";

interface StreakCounterProps {
  count: number;
  freezeTokens: number;
}

export function StreakCounter({ count, freezeTokens }: StreakCounterProps) {
  const isActive = count > 0;

  return (
    <motion.div
      className="flex items-center gap-4 rounded-2xl border border-border bg-card p-5"
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <motion.div
        className={`w-14 h-14 rounded-xl flex items-center justify-center ${
          isActive ? "bg-streak-flame/20" : "bg-muted"
        }`}
        animate={isActive ? { scale: [1, 1.1, 1] } : {}}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        <Flame
          className={`w-7 h-7 ${
            isActive ? "text-streak-flame fill-streak-flame" : "text-muted-foreground"
          }`}
        />
      </motion.div>

      <div>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-display font-bold">{count}</span>
          <span className="text-sm font-display font-semibold text-muted-foreground">
            day{count !== 1 ? "s" : ""}
          </span>
        </div>
        <p className="text-xs text-muted-foreground font-body">
          {isActive ? "Keep it going!" : "Start your streak today!"}
        </p>
      </div>

      {freezeTokens > 0 && (
        <div className="ml-auto flex items-center gap-1 bg-info/10 text-info px-3 py-1.5 rounded-full">
          <Snowflake className="w-4 h-4" />
          <span className="text-xs font-display font-bold">{freezeTokens}</span>
        </div>
      )}
    </motion.div>
  );
}
