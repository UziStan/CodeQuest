"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/providers/auth-provider";
import { createClient } from "@/lib/supabase/client";
import { KidWelcomeCard } from "@/components/dashboard/kid-welcome-card";
import { ContinueLessonCard } from "@/components/dashboard/continue-lesson-card";
import { DailyChallengeCard } from "@/components/dashboard/daily-challenge-card";
import { AchievementsPreview } from "@/components/dashboard/achievements-preview";
import { StreakCounter } from "@/components/gamification/streak-counter";
import { ConfettiBurst } from "@/components/gamification/confetti-burst";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";
import { motion } from "motion/react";
import { BookOpen, Brain, Swords } from "lucide-react";
import type { UserBadge } from "@/types/database";

const quickActions = [
  { href: "/courses", icon: BookOpen, label: "Courses", color: "bg-primary/10 text-primary" },
  { href: "/courses", icon: Brain, label: "Puzzles", color: "bg-accent/10 text-accent" },
  { href: "/challenges", icon: Swords, label: "Challenges", color: "bg-secondary/10 text-secondary" },
];

interface ContinueData {
  courseTitle: string;
  lessonTitle: string;
  courseSlug: string;
  lessonSlug: string;
  progress: number;
  totalExercises: number;
  completedExercises: number;
}

export default function KidDashboard() {
  const { profile, isLoading } = useAuth();
  const [continueData, setContinueData] = useState<ContinueData | null>(null);
  const [recentBadges, setRecentBadges] = useState<UserBadge[]>([]);
  const [dataLoaded, setDataLoaded] = useState(false);
  const supabase = createClient();

  useEffect(() => {
    if (!profile) return;

    async function fetchDashboardData() {
      // Fetch most recent progress to determine "continue" lesson
      const { data: recentProgress } = await supabase
        .from("progress")
        .select("course_id, lesson_id")
        .eq("user_id", profile!.id)
        .order("created_at", { ascending: false })
        .limit(1)
        .maybeSingle();

      if (recentProgress) {
        // Fetch course and lesson details
        const [{ data: course }, { data: lesson }] = await Promise.all([
          supabase
            .from("courses")
            .select("title, slug")
            .eq("id", recentProgress.course_id)
            .single(),
          supabase
            .from("lessons")
            .select("title, slug, id")
            .eq("id", recentProgress.lesson_id)
            .single(),
        ]);

        if (course && lesson) {
          // Count exercises and completed
          const { count: totalExercises } = await supabase
            .from("exercises")
            .select("id", { count: "exact", head: true })
            .eq("lesson_id", lesson.id);

          const { count: completedExercises } = await supabase
            .from("progress")
            .select("id", { count: "exact", head: true })
            .eq("user_id", profile!.id)
            .eq("lesson_id", lesson.id)
            .eq("status", "completed");

          const total = totalExercises ?? 3;
          const completed = completedExercises ?? 0;

          setContinueData({
            courseTitle: course.title,
            lessonTitle: lesson.title,
            courseSlug: course.slug,
            lessonSlug: lesson.slug,
            progress: total > 0 ? Math.round((completed / total) * 100) : 0,
            totalExercises: total,
            completedExercises: completed,
          });
        }
      } else {
        // No progress yet — suggest first published course
        const { data: firstCourse } = await supabase
          .from("courses")
          .select("title, slug, id")
          .eq("is_published", true)
          .order("sort_order")
          .limit(1)
          .maybeSingle();

        if (firstCourse) {
          const { data: firstLesson } = await supabase
            .from("lessons")
            .select("title, slug, id")
            .eq("course_id", firstCourse.id)
            .order("sort_order")
            .limit(1)
            .maybeSingle();

          if (firstLesson) {
            const { count: totalExercises } = await supabase
              .from("exercises")
              .select("id", { count: "exact", head: true })
              .eq("lesson_id", firstLesson.id);

            setContinueData({
              courseTitle: firstCourse.title,
              lessonTitle: firstLesson.title,
              courseSlug: firstCourse.slug,
              lessonSlug: firstLesson.slug,
              progress: 0,
              totalExercises: totalExercises ?? 3,
              completedExercises: 0,
            });
          }
        }
      }

      // Fetch recent badges
      const { data: badges } = await supabase
        .from("user_badges")
        .select("*, badge:badges(*)")
        .eq("user_id", profile!.id)
        .order("earned_at", { ascending: false })
        .limit(3);

      if (badges) {
        setRecentBadges(badges as UserBadge[]);
      }

      setDataLoaded(true);
    }

    fetchDashboardData();
  }, [supabase, profile]);

  if (isLoading || !dataLoaded) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-40 w-full" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Skeleton className="h-64 lg:col-span-2" />
          <Skeleton className="h-64" />
        </div>
      </div>
    );
  }

  if (!profile) return null;

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <ConfettiBurst />

      {/* Welcome */}
      <KidWelcomeCard profile={profile} />

      {/* Quick actions */}
      <div className="grid grid-cols-3 gap-3">
        {quickActions.map((action, i) => (
          <motion.div
            key={action.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.05 }}
          >
            <Link
              href={action.href}
              className="flex items-center gap-3 p-4 rounded-2xl border border-border bg-card hover:shadow-md hover:-translate-y-0.5 transition-all"
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${action.color}`}>
                <action.icon className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-sm">{action.label}</span>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Continue lesson */}
        <div className="lg:col-span-2 space-y-6">
          {continueData ? (
            <ContinueLessonCard
              courseTitle={continueData.courseTitle}
              lessonTitle={continueData.lessonTitle}
              courseSlug={continueData.courseSlug}
              lessonSlug={continueData.lessonSlug}
              progress={continueData.progress}
              totalExercises={continueData.totalExercises}
              completedExercises={continueData.completedExercises}
            />
          ) : (
            <ContinueLessonCard
              courseTitle="Logic Lab"
              lessonTitle="Pattern Detective"
              courseSlug="logic-lab"
              lessonSlug="pattern-detective"
            />
          )}
          <AchievementsPreview recentBadges={recentBadges} />
        </div>

        {/* Right: Streak + Daily challenge */}
        <div className="space-y-6">
          <StreakCounter
            count={profile.streak_count}
            freezeTokens={profile.freeze_tokens}
          />
          <DailyChallengeCard />
        </div>
      </div>
    </div>
  );
}
