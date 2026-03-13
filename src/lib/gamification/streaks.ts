import type { StreakInfo } from "@/types/gamification";

export function calculateStreak(
  currentCount: number,
  lastDate: string | null,
  freezeTokens: number,
  today: string = new Date().toISOString().split("T")[0]
): StreakInfo & { newCount: number; newFreezeTokens: number; newLastDate: string } {
  if (!lastDate) {
    return {
      count: 1,
      isActive: true,
      lastDate: today,
      freezeTokens,
      newCount: 1,
      newFreezeTokens: freezeTokens,
      newLastDate: today,
    };
  }

  const last = new Date(lastDate);
  const now = new Date(today);
  const diffDays = Math.floor(
    (now.getTime() - last.getTime()) / (1000 * 60 * 60 * 24)
  );

  // Same day — no change
  if (diffDays === 0) {
    return {
      count: currentCount,
      isActive: true,
      lastDate,
      freezeTokens,
      newCount: currentCount,
      newFreezeTokens: freezeTokens,
      newLastDate: lastDate,
    };
  }

  // Next day — increment
  if (diffDays === 1) {
    return {
      count: currentCount + 1,
      isActive: true,
      lastDate: today,
      freezeTokens,
      newCount: currentCount + 1,
      newFreezeTokens: freezeTokens,
      newLastDate: today,
    };
  }

  // Missed one day — try freeze token
  if (diffDays === 2 && freezeTokens > 0) {
    return {
      count: currentCount + 1,
      isActive: true,
      lastDate: today,
      freezeTokens: freezeTokens - 1,
      newCount: currentCount + 1,
      newFreezeTokens: freezeTokens - 1,
      newLastDate: today,
    };
  }

  // Streak broken
  return {
    count: 1,
    isActive: true,
    lastDate: today,
    freezeTokens,
    newCount: 1,
    newFreezeTokens: freezeTokens,
    newLastDate: today,
  };
}
