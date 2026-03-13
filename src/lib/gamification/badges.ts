import type { Badge } from "@/types/database";

export interface BadgeCheck {
  type: string;
  count?: number;
  level?: number;
  seconds?: number;
  exercise_type?: string;
  before?: number;
  after?: number;
}

export function checkBadgeCondition(
  condition: BadgeCheck,
  stats: {
    exercisesCompleted: number;
    streakCount: number;
    level: number;
    coursesCompleted: number;
    coursesStarted: number;
    hintsUsed: number;
    exercisesByType: Record<string, number>;
    fastestExerciseSeconds: number;
    perfectNoHints: boolean;
    currentHour: number;
  }
): boolean {
  switch (condition.type) {
    case "first_exercise_complete":
      return stats.exercisesCompleted >= 1;

    case "streak":
      return stats.streakCount >= (condition.count ?? 1);

    case "exercise_type_complete":
      return (
        (stats.exercisesByType[condition.exercise_type ?? ""] ?? 0) >=
        (condition.count ?? 1)
      );

    case "course_complete":
      return stats.coursesCompleted >= (condition.count ?? 1);

    case "courses_started":
      return stats.coursesStarted >= (condition.count ?? 1);

    case "speed_complete":
      return stats.fastestExerciseSeconds <= (condition.seconds ?? 60);

    case "perfect_no_hints":
      return stats.perfectNoHints;

    case "level_reached":
      return stats.level >= (condition.level ?? 1);

    case "hints_used":
      return stats.hintsUsed >= (condition.count ?? 1);

    case "time_of_day":
      if (condition.after !== undefined) {
        return stats.currentHour >= condition.after;
      }
      if (condition.before !== undefined) {
        return stats.currentHour < condition.before;
      }
      return false;

    default:
      return false;
  }
}

export function getUnlockedBadges(
  allBadges: Badge[],
  earnedBadgeIds: Set<string>,
  stats: Parameters<typeof checkBadgeCondition>[1]
): Badge[] {
  return allBadges.filter((badge) => {
    if (earnedBadgeIds.has(badge.id)) return false;
    return checkBadgeCondition(badge.condition_json as unknown as BadgeCheck, stats);
  });
}
