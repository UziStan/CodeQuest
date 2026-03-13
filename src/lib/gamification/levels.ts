import { XP_PER_LEVEL } from "@/lib/utils/constants";
import type { LevelInfo } from "@/types/gamification";

export function getLevelInfo(xp: number): LevelInfo {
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
}

export function getXPForLevel(level: number): number {
  return XP_PER_LEVEL[level - 1] ?? 0;
}
