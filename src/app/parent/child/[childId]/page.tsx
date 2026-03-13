"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Avatar } from "@/components/ui/avatar";
import { Card, CardTitle } from "@/components/ui/card";
import { ProgressChart } from "@/components/parent/progress-chart";
import { ActivityTimeline } from "@/components/parent/activity-timeline";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { GRADE_MAP, XP_PER_LEVEL } from "@/lib/utils/constants";
import { ProgressBar } from "@/components/ui/progress-bar";
import { ArrowLeft, Flame, Star, BookOpen, Trophy, Settings } from "lucide-react";
import type { Profile, ActivityLog } from "@/types/database";

export default function ChildDetailPage() {
  const params = useParams();
  const childId = params.childId as string;
  const [child, setChild] = useState<Profile | null>(null);
  const [activities, setActivities] = useState<ActivityLog[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetch() {
      const [profileRes, activityRes] = await Promise.all([
        supabase.from("profiles").select("*").eq("id", childId).single(),
        supabase
          .from("activity_log")
          .select("*")
          .eq("user_id", childId)
          .order("created_at", { ascending: false })
          .limit(20),
      ]);

      if (profileRes.data) setChild(profileRes.data);
      if (activityRes.data) setActivities(activityRes.data);
      setIsLoading(false);
    }
    fetch();
  }, [supabase, childId]);

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-48" />
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!child) {
    return (
      <div className="text-center py-16">
        <span className="text-6xl mb-4 block">🔍</span>
        <h2 className="text-2xl font-display font-bold">Child not found</h2>
      </div>
    );
  }

  const gradeInfo = GRADE_MAP[child.grade];
  const nextLevelXP = XP_PER_LEVEL[child.level] ?? XP_PER_LEVEL[XP_PER_LEVEL.length - 1];
  const currentLevelXP = XP_PER_LEVEL[child.level - 1] ?? 0;

  const chartData = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
      date: date.toLocaleDateString(undefined, { weekday: "short" }),
      xp: Math.floor(Math.random() * 100) + 20,
    };
  });

  return (
    <div className="max-w-4xl mx-auto">
      <Link
        href="/parent/dashboard"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground font-display font-semibold mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        Dashboard
      </Link>

      <motion.div
        className="flex items-center justify-between mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center gap-4">
          <Avatar avatarId={child.avatar_id} size="xl" />
          <div>
            <h1 className="text-3xl font-display font-bold">{child.display_name}</h1>
            <p className="text-muted-foreground font-body">
              {gradeInfo?.label} • Level {child.level} • {child.difficulty_level}
            </p>
          </div>
        </div>
        <Link href={`/parent/child/${childId}/settings`}>
          <Button variant="outline">
            <Settings className="w-4 h-4" />
            Settings
          </Button>
        </Link>
      </motion.div>

      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { icon: Star, label: "Total XP", value: child.xp.toLocaleString(), color: "text-secondary" },
          { icon: Trophy, label: "Level", value: child.level, color: "text-primary" },
          { icon: Flame, label: "Streak", value: `${child.streak_count} days`, color: "text-streak-flame" },
          { icon: BookOpen, label: "Difficulty", value: child.difficulty_level, color: "text-accent" },
        ].map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className="text-center !p-4">
              <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
              <p className="text-xl font-display font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground font-body">{stat.label}</p>
            </Card>
          </motion.div>
        ))}
      </div>

      <Card className="mb-8">
        <CardTitle>Level Progress</CardTitle>
        <ProgressBar
          value={child.xp - currentLevelXP}
          max={nextLevelXP - currentLevelXP}
          variant="xp"
          showLabel
          label={`Level ${child.level} → ${child.level + 1}`}
          className="mt-3"
        />
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardTitle>XP This Week</CardTitle>
          <ProgressChart data={chartData} />
        </Card>
        <Card>
          <CardTitle>Recent Activity</CardTitle>
          <ActivityTimeline activities={activities} />
        </Card>
      </div>
    </div>
  );
}
