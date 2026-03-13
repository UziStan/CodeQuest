"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { UserBadge } from "@/types/database";

interface AchievementsPreviewProps {
  recentBadges: UserBadge[];
}

export function AchievementsPreview({ recentBadges }: AchievementsPreviewProps) {
  const emptySlots = Math.max(0, 3 - recentBadges.length);

  return (
    <motion.div
      className="rounded-2xl border border-border bg-card p-6"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4, duration: 0.5 }}
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold">Recent Badges</h3>
        <Link
          href="/achievements"
          className="flex items-center gap-1 text-sm text-primary font-display font-semibold hover:underline"
        >
          View All
          <ChevronRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="flex gap-3">
        {recentBadges.map((ub, i) => (
          <motion.div
            key={ub.id}
            className="flex-1 text-center p-3 rounded-xl bg-muted/50 border border-border"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.5 + i * 0.1, type: "spring" }}
          >
            <div className="text-3xl mb-1">{ub.badge?.icon_url || "🏅"}</div>
            <p className="text-xs font-display font-bold truncate">
              {ub.badge?.title || "Badge"}
            </p>
          </motion.div>
        ))}

        {/* Empty slots */}
        {Array.from({ length: emptySlots }).map((_, i) => (
          <div
            key={`empty-${i}`}
            className="flex-1 text-center p-3 rounded-xl bg-muted/30 border border-dashed border-border"
          >
            <div className="text-3xl mb-1 opacity-20">🔒</div>
            <p className="text-xs font-display font-bold text-muted-foreground">
              Locked
            </p>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
