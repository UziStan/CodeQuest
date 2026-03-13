"use client";

import { motion } from "motion/react";
import type { ActivityLog } from "@/types/database";

const eventIcons: Record<string, string> = {
  lesson_complete: "📖",
  exercise_complete: "✅",
  badge_earned: "🏅",
  level_up: "⬆️",
  login: "👋",
  streak: "🔥",
};

interface ActivityTimelineProps {
  activities: ActivityLog[];
}

export function ActivityTimeline({ activities }: ActivityTimelineProps) {
  if (activities.length === 0) {
    return (
      <div className="text-center py-8 text-muted-foreground font-body">
        No recent activity yet.
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {activities.map((activity, i) => (
        <motion.div
          key={activity.id}
          className="flex items-start gap-3 p-3 rounded-xl bg-muted/30"
          initial={{ opacity: 0, x: -10 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.05 }}
        >
          <span className="text-xl flex-shrink-0">
            {eventIcons[activity.event_type] || "📝"}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-body text-foreground">
              {formatEventDescription(activity)}
            </p>
            <p className="text-xs text-muted-foreground font-body mt-0.5">
              {new Date(activity.created_at).toLocaleDateString(undefined, {
                weekday: "short",
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

function formatEventDescription(activity: ActivityLog): string {
  const meta = activity.metadata_json;
  switch (activity.event_type) {
    case "lesson_complete":
      return `Completed lesson: ${meta.lesson_title || "Unknown"}`;
    case "exercise_complete":
      return `Solved an exercise (+${meta.xp_earned || 0} XP)`;
    case "badge_earned":
      return `Earned badge: ${meta.badge_title || "Unknown"}`;
    case "level_up":
      return `Leveled up to Level ${meta.new_level || "?"}!`;
    case "login":
      return "Logged in";
    case "streak":
      return `${meta.streak_count || 0}-day streak!`;
    default:
      return activity.event_type.replace(/_/g, " ");
  }
}
