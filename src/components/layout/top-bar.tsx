"use client";

import { useAuth } from "@/providers/auth-provider";
import { useGamification } from "@/providers/gamification-provider";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Flame, Snowflake } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function TopBar() {
  const { profile } = useAuth();
  const { getLevelInfo, toasts, dismissToast } = useGamification();
  const levelInfo = getLevelInfo();

  return (
    <header className="sticky top-0 z-30 bg-card/80 backdrop-blur-md border-b border-border px-6 py-3">
      <div className="flex items-center justify-between gap-4">
        {/* XP Bar */}
        <div className="flex-1 max-w-md">
          <ProgressBar
            value={levelInfo.xpInLevel}
            max={levelInfo.xpForNext}
            variant="xp"
            size="sm"
            label={`Level ${levelInfo.current}`}
            showLabel
          />
        </div>

        {/* Streak */}
        {profile && (
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5">
              <Flame
                className={`w-5 h-5 ${
                  profile.streak_count > 0
                    ? "text-streak-flame fill-streak-flame"
                    : "text-muted-foreground"
                }`}
              />
              <span className="font-display font-bold text-sm">
                {profile.streak_count}
              </span>
            </div>

            {profile.freeze_tokens > 0 && (
              <div className="flex items-center gap-1 text-info">
                <Snowflake className="w-4 h-4" />
                <span className="text-xs font-display font-bold">
                  {profile.freeze_tokens}
                </span>
              </div>
            )}

            <div className="text-sm font-display font-bold text-secondary">
              {profile.xp} XP
            </div>
          </div>
        )}
      </div>

      {/* Reward toasts */}
      <div className="fixed top-4 right-4 z-50 space-y-2">
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: 100, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100, scale: 0.8 }}
              className="bg-card border border-border shadow-xl rounded-2xl p-4 min-w-[200px] cursor-pointer"
              onClick={() => dismissToast(toast.id)}
            >
              <p className="font-display font-bold text-sm">
                {toast.type === "xp" && "⭐ "}
                {toast.type === "badge" && "🏅 "}
                {toast.type === "level-up" && "🎉 "}
                {toast.type === "streak" && "🔥 "}
                {toast.title}
              </p>
              <p className="text-xs text-muted-foreground font-body">
                {toast.description}
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </header>
  );
}
