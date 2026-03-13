"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Card } from "@/components/ui/card";
import { Flame, Star, BookOpen, ChevronRight } from "lucide-react";
import { GRADE_MAP, XP_PER_LEVEL } from "@/lib/utils/constants";
import type { Profile } from "@/types/database";

interface ChildOverviewCardProps {
  child: Profile;
  index: number;
}

export function ChildOverviewCard({ child, index }: ChildOverviewCardProps) {
  const gradeInfo = GRADE_MAP[child.grade];
  const nextLevelXP = XP_PER_LEVEL[child.level] ?? XP_PER_LEVEL[XP_PER_LEVEL.length - 1];
  const currentLevelXP = XP_PER_LEVEL[child.level - 1] ?? 0;
  const progressInLevel = child.xp - currentLevelXP;
  const xpNeeded = nextLevelXP - currentLevelXP;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
    >
      <Link href={`/parent/child/${child.id}`}>
        <Card variant="interactive">
          <div className="flex items-center gap-4 mb-4">
            <Avatar avatarId={child.avatar_id} size="lg" />
            <div className="flex-1">
              <h3 className="text-xl font-display font-bold">{child.display_name}</h3>
              <p className="text-sm text-muted-foreground font-body">
                {gradeInfo?.label} • {child.difficulty_level}
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-muted-foreground" />
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-2.5">
              <Star className="w-4 h-4 text-secondary" />
              <div>
                <p className="text-sm font-display font-bold">{child.xp}</p>
                <p className="text-[10px] text-muted-foreground font-body">XP</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-2.5">
              <Flame className="w-4 h-4 text-streak-flame" />
              <div>
                <p className="text-sm font-display font-bold">{child.streak_count}</p>
                <p className="text-[10px] text-muted-foreground font-body">Streak</p>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-muted/50 rounded-lg p-2.5">
              <BookOpen className="w-4 h-4 text-primary" />
              <div>
                <p className="text-sm font-display font-bold">Lv.{child.level}</p>
                <p className="text-[10px] text-muted-foreground font-body">Level</p>
              </div>
            </div>
          </div>

          {/* Level progress */}
          <ProgressBar
            value={progressInLevel}
            max={xpNeeded}
            variant="xp"
            size="sm"
            showLabel
            label={`Level ${child.level}`}
          />
        </Card>
      </Link>
    </motion.div>
  );
}
