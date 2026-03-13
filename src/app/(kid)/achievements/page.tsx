"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/providers/auth-provider";
import { Skeleton } from "@/components/ui/skeleton";
import { Medal } from "lucide-react";
import { BADGE_RARITIES } from "@/lib/utils/constants";
import type { Badge, UserBadge } from "@/types/database";

export default function AchievementsPage() {
  const { profile } = useAuth();
  const [allBadges, setAllBadges] = useState<Badge[]>([]);
  const [earnedBadges, setEarnedBadges] = useState<UserBadge[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetch() {
      const [badgeRes, earnedRes] = await Promise.all([
        supabase.from("badges").select("*"),
        profile
          ? supabase.from("user_badges").select("*, badge:badges(*)").eq("user_id", profile.id)
          : Promise.resolve({ data: [] }),
      ]);

      if (badgeRes.data) setAllBadges(badgeRes.data);
      if (earnedRes.data) setEarnedBadges(earnedRes.data as unknown as UserBadge[]);
      setIsLoading(false);
    }
    fetch();
  }, [supabase, profile]);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-12 w-48" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-40" />
          ))}
        </div>
      </div>
    );
  }

  const earnedIds = new Set(earnedBadges.map((ub) => ub.badge_id));

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold flex items-center gap-3">
          <Medal className="w-8 h-8 text-secondary" />
          Achievements
        </h1>
        <p className="text-muted-foreground font-body mt-1">
          {earnedBadges.length} of {allBadges.length} badges earned
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {allBadges.map((badge, i) => {
          const isEarned = earnedIds.has(badge.id);
          const rarityInfo = BADGE_RARITIES[badge.rarity as keyof typeof BADGE_RARITIES];

          return (
            <motion.div
              key={badge.id}
              className={`relative rounded-2xl border-2 p-5 text-center transition-all ${
                isEarned
                  ? "bg-card border-border shadow-lg"
                  : "bg-muted/30 border-dashed border-border opacity-50"
              }`}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: isEarned ? 1 : 0.5, scale: 1 }}
              transition={{ delay: i * 0.05, type: "spring" }}
              whileHover={isEarned ? { y: -4, scale: 1.02 } : {}}
            >
              {/* Rarity glow */}
              {isEarned && (
                <div
                  className="absolute inset-0 rounded-2xl opacity-20 blur-xl"
                  style={{ backgroundColor: rarityInfo.color }}
                />
              )}

              <div className="relative z-10">
                <div className="text-4xl mb-3">{badge.icon_url}</div>
                <h3 className="font-display font-bold text-sm mb-1">
                  {badge.title}
                </h3>
                <p className="text-xs text-muted-foreground font-body mb-2">
                  {badge.description}
                </p>
                <span
                  className="inline-flex text-[10px] font-display font-bold px-2 py-0.5 rounded-full"
                  style={{
                    backgroundColor: `${rarityInfo.color}20`,
                    color: rarityInfo.color,
                  }}
                >
                  {rarityInfo.label}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
