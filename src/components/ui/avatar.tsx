"use client";

import { cn } from "@/lib/utils/cn";
import { AVATAR_OPTIONS } from "@/lib/utils/constants";

interface AvatarProps {
  avatarId: string;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
  showName?: boolean;
}

const sizeStyles = {
  sm: "w-8 h-8 text-lg",
  md: "w-12 h-12 text-2xl",
  lg: "w-16 h-16 text-3xl",
  xl: "w-24 h-24 text-5xl",
};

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

export function Avatar({ avatarId, size = "md", className, showName }: AvatarProps) {
  const avatar = AVATAR_OPTIONS.find((a) => a.id === avatarId);
  const emoji = avatarEmojis[avatarId] || "🎮";

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div
        className={cn(
          "rounded-full flex items-center justify-center font-display font-bold border-2 border-white/20 shadow-md select-none",
          sizeStyles[size]
        )}
        style={{ backgroundColor: avatar?.color || "#6B7280" }}
      >
        {emoji}
      </div>
      {showName && avatar && (
        <span className="font-display font-semibold text-sm">{avatar.name}</span>
      )}
    </div>
  );
}
