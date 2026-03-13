import type { XPEvent } from "@/types/gamification";

export function calculateXP(params: {
  baseReward: number;
  streakCount: number;
  hintsUsed: number;
  hintCost: number;
  timeSeconds?: number;
  parTime?: number;
}): XPEvent {
  const { baseReward, streakCount, hintsUsed, hintCost, timeSeconds, parTime } = params;

  // Streak multiplier: 1.0 base, +0.1 per day, max 2.0
  const multiplier = Math.min(1 + streakCount * 0.1, 2.0);

  // Hint penalty
  const hintPenalty = hintsUsed * hintCost;

  // Speed bonus: 20% extra if under par time
  let speedBonus = 0;
  if (timeSeconds && parTime && timeSeconds < parTime) {
    speedBonus = Math.round(baseReward * 0.2);
  }

  const total = Math.max(
    0,
    Math.round(baseReward * multiplier - hintPenalty + speedBonus)
  );

  return {
    source: "exercise",
    amount: baseReward + speedBonus,
    multiplier,
    hint_penalty: hintPenalty,
    total,
  };
}
