"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils/cn";

interface ProgressBarProps {
  value: number; // 0-100
  max?: number;
  variant?: "xp" | "lesson" | "default";
  showLabel?: boolean;
  label?: string;
  size?: "sm" | "md" | "lg";
  animated?: boolean;
  className?: string;
}

const sizeStyles = {
  sm: "h-2",
  md: "h-3.5",
  lg: "h-5",
};

export function ProgressBar({
  value,
  max = 100,
  variant = "default",
  showLabel = false,
  label,
  size = "md",
  animated = true,
  className,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  return (
    <div className={cn("w-full", className)}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && (
            <span className="text-sm font-display font-semibold text-foreground">
              {label}
            </span>
          )}
          {showLabel && (
            <span className="text-xs font-body font-bold text-muted-foreground">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full overflow-hidden bg-muted",
          sizeStyles[size]
        )}
      >
        <motion.div
          className={cn(
            "h-full rounded-full",
            variant === "xp" &&
              "bg-gradient-to-r from-xp-bar to-secondary animate-pulse-glow",
            variant === "lesson" && "bg-primary",
            variant === "default" && "bg-primary"
          )}
          initial={animated ? { width: 0 } : false}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        />
      </div>
    </div>
  );
}
