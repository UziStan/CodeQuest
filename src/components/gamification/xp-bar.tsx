"use client";

import { motion } from "motion/react";
import { useGamification } from "@/providers/gamification-provider";
import { Star } from "lucide-react";

export function XPBar() {
  const { getLevelInfo } = useGamification();
  const info = getLevelInfo();

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-1.5">
        <Star className="w-5 h-5 text-xp-bar fill-xp-bar" />
        <span className="font-display font-bold text-sm">Lv.{info.current}</span>
      </div>
      <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
        <motion.div
          className="h-full bg-gradient-to-r from-xp-bar to-secondary rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${info.progress * 100}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>
      <span className="text-xs font-body text-muted-foreground whitespace-nowrap">
        {info.xpInLevel}/{info.xpForNext} XP
      </span>
    </div>
  );
}
