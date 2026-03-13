"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";
import { AVATAR_OPTIONS } from "@/lib/utils/constants";

const avatarEmojis: Record<string, string> = {
  byte: "🤖",
  pixel: "🦊",
  loop: "🦉",
  spark: "⚡",
  nova: "⭐",
  glitch: "🐱",
  dash: "🐰",
  ember: "🐉",
};

interface AvatarPickerProps {
  selected: string | null;
  onSelect: (avatarId: string) => void;
}

export function AvatarPicker({ selected, onSelect }: AvatarPickerProps) {
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-display font-bold text-center">
        Pick Your Companion! 🎭
      </h2>
      <p className="text-sm text-muted-foreground text-center font-body">
        This character will guide you on your coding quest
      </p>
      <div className="grid grid-cols-4 gap-3">
        {AVATAR_OPTIONS.map((avatar, i) => {
          const isSelected = selected === avatar.id;
          return (
            <motion.button
              key={avatar.id}
              type="button"
              onClick={() => onSelect(avatar.id)}
              className={cn(
                "flex flex-col items-center p-3 rounded-2xl border-2 transition-all",
                isSelected
                  ? "border-primary bg-primary/10 shadow-md scale-105"
                  : "border-border bg-background hover:border-primary/30 hover:bg-muted/50"
              )}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: isSelected ? 1.05 : 1 }}
              transition={{ delay: i * 0.05, type: "spring", stiffness: 300 }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center text-2xl mb-1 shadow-sm"
                style={{ backgroundColor: avatar.color }}
              >
                {avatarEmojis[avatar.id]}
              </div>
              <span className="text-xs font-display font-bold">{avatar.name}</span>
              <span className="text-[10px] text-muted-foreground font-body leading-tight text-center">
                {avatar.description}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
