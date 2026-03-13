"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import { useAuth } from "./auth-provider";
import { useSound } from "./sound-provider";
import { createClient } from "@/lib/supabase/client";
import { XP_PER_LEVEL } from "@/lib/utils/constants";
import type { LevelInfo, XPEvent } from "@/types/gamification";

interface RewardToast {
  id: string;
  type: "xp" | "badge" | "level-up" | "streak";
  title: string;
  description: string;
}

interface GamificationContextType {
  awardXP: (event: Omit<XPEvent, "total">) => Promise<void>;
  getLevelInfo: () => LevelInfo;
  toasts: RewardToast[];
  dismissToast: (id: string) => void;
  showConfetti: boolean;
  setShowConfetti: (show: boolean) => void;
}

const GamificationContext = createContext<GamificationContextType>({
  awardXP: async () => {},
  getLevelInfo: () => ({ current: 1, xp: 0, xpForNext: 100, xpInLevel: 0, progress: 0 }),
  toasts: [],
  dismissToast: () => {},
  showConfetti: false,
  setShowConfetti: () => {},
});

export function GamificationProvider({ children }: { children: ReactNode }) {
  const { profile, refreshProfile } = useAuth();
  const { playSound } = useSound();
  const [toasts, setToasts] = useState<RewardToast[]>([]);
  const [showConfetti, setShowConfetti] = useState(false);
  const supabase = createClient();

  const addToast = useCallback((toast: Omit<RewardToast, "id">) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4000);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const getLevelInfo = useCallback((): LevelInfo => {
    const xp = profile?.xp ?? 0;
    let level = 1;
    for (let i = 1; i < XP_PER_LEVEL.length; i++) {
      if (xp >= XP_PER_LEVEL[i]) {
        level = i + 1;
      } else break;
    }
    const currentThreshold = XP_PER_LEVEL[level - 1] ?? 0;
    const nextThreshold = XP_PER_LEVEL[level] ?? XP_PER_LEVEL[XP_PER_LEVEL.length - 1];
    const xpInLevel = xp - currentThreshold;
    const xpForNext = nextThreshold - currentThreshold;
    return {
      current: level,
      xp,
      xpForNext,
      xpInLevel,
      progress: xpForNext > 0 ? xpInLevel / xpForNext : 1,
    };
  }, [profile?.xp]);

  const awardXP = useCallback(
    async (event: Omit<XPEvent, "total">) => {
      if (!profile) return;

      const total = Math.max(
        0,
        Math.round(event.amount * event.multiplier - event.hint_penalty)
      );

      const oldLevel = getLevelInfo().current;
      const newXP = profile.xp + total;

      // Update in database
      await supabase
        .from("profiles")
        .update({ xp: newXP })
        .eq("id", profile.id);

      await refreshProfile();

      // XP toast
      playSound("xp-gain");
      addToast({
        type: "xp",
        title: `+${total} XP`,
        description: `${event.source} reward`,
      });

      // Check level up
      let newLevel = 1;
      for (let i = 1; i < XP_PER_LEVEL.length; i++) {
        if (newXP >= XP_PER_LEVEL[i]) newLevel = i + 1;
        else break;
      }

      if (newLevel > oldLevel) {
        playSound("level-up");
        setShowConfetti(true);
        addToast({
          type: "level-up",
          title: `Level ${newLevel}!`,
          description: "You leveled up! Keep going!",
        });
        setTimeout(() => setShowConfetti(false), 3000);

        await supabase
          .from("profiles")
          .update({ level: newLevel })
          .eq("id", profile.id);
      }
    },
    [profile, getLevelInfo, supabase, refreshProfile, playSound, addToast]
  );

  return (
    <GamificationContext.Provider
      value={{
        awardXP,
        getLevelInfo,
        toasts,
        dismissToast,
        showConfetti,
        setShowConfetti,
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  return useContext(GamificationContext);
}
