import type { DifficultyLevel } from "@/types/database";

export function getDifficultyFromGrade(grade: number): DifficultyLevel {
  if (grade <= 4) return "beginner";
  if (grade <= 6) return "intermediate";
  return "advanced";
}

export function shouldSuggestDifficultyChange(
  recentScores: number[],
  currentDifficulty: DifficultyLevel
): "up" | "down" | null {
  if (recentScores.length < 3) return null;

  const lastThree = recentScores.slice(-3);
  const avgScore = lastThree.reduce((a, b) => a + b, 0) / lastThree.length;

  // All high scores — suggest harder
  if (avgScore >= 90 && currentDifficulty !== "advanced") return "up";

  // All low scores — suggest easier
  if (avgScore < 50 && currentDifficulty !== "beginner") return "down";

  return null;
}
