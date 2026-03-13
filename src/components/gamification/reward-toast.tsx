"use client";

import { motion } from "motion/react";

interface RewardToastProps {
  type: "xp" | "badge" | "level-up" | "streak";
  title: string;
  description: string;
  onDismiss: () => void;
}

const icons: Record<string, string> = {
  xp: "⭐",
  badge: "🏅",
  "level-up": "🎉",
  streak: "🔥",
};

export function RewardToast({ type, title, description, onDismiss }: RewardToastProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.8 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.8 }}
      className="bg-card border border-border shadow-xl rounded-2xl p-4 min-w-[220px] cursor-pointer"
      onClick={onDismiss}
    >
      <div className="flex items-center gap-3">
        <span className="text-2xl">{icons[type]}</span>
        <div>
          <p className="font-display font-bold text-sm">{title}</p>
          <p className="text-xs text-muted-foreground font-body">{description}</p>
        </div>
      </div>
    </motion.div>
  );
}
