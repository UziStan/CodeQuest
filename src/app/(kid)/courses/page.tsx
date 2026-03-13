"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { useAuth } from "@/providers/auth-provider";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Brain, Code2, Globe, Sparkles } from "lucide-react";
import type { Course } from "@/types/database";

const languageIcons: Record<string, { icon: typeof Code2; color: string }> = {
  logic: { icon: Brain, color: "text-purple-500" },
  javascript: { icon: Code2, color: "text-yellow-500" },
  python: { icon: Sparkles, color: "text-blue-500" },
  html_css: { icon: Globe, color: "text-orange-500" },
};

export default function CoursesPage() {
  const { profile } = useAuth();
  const [courses, setCourses] = useState<Course[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchCourses() {
      const { data } = await supabase
        .from("courses")
        .select("*")
        .eq("is_published", true)
        .order("sort_order");

      if (data) {
        // Filter by grade
        const filtered = profile
          ? data.filter(
              (c: Course) => c.min_grade <= profile.grade && c.max_grade >= profile.grade
            )
          : data;
        setCourses(filtered);
      }
      setIsLoading(false);
    }

    fetchCourses();
  }, [supabase, profile]);

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto space-y-6">
        <Skeleton className="h-12 w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-64" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        className="mb-8"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-display font-bold flex items-center gap-3">
          <BookOpen className="w-8 h-8 text-primary" />
          Courses
        </h1>
        <p className="text-muted-foreground font-body mt-1">
          Pick a course and start your adventure!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map((course, i) => {
          const lang = languageIcons[course.language] || languageIcons.javascript;
          const LangIcon = lang.icon;

          return (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Link href={`/courses/${course.slug}`}>
                <Card variant="interactive" className="h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-12 h-12 rounded-xl bg-muted flex items-center justify-center`}>
                      <LangIcon className={`w-6 h-6 ${lang.color}`} />
                    </div>
                    <Badge>{course.difficulty}</Badge>
                  </div>

                  <h3 className="text-lg font-display font-bold mb-2">
                    {course.title}
                  </h3>
                  <p className="text-sm text-muted-foreground font-body mb-4 line-clamp-2">
                    {course.description}
                  </p>

                  <div className="flex items-center justify-between text-xs text-muted-foreground font-body mb-3">
                    <span>{course.total_lessons} lessons</span>
                    <span className="text-secondary font-bold">{course.total_xp} XP</span>
                  </div>

                  <ProgressBar value={0} size="sm" variant="lesson" />
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>

      {courses.length === 0 && (
        <motion.div
          className="text-center py-16"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="text-6xl mb-4 block">📚</span>
          <h2 className="text-2xl font-display font-bold mb-2">No courses yet!</h2>
          <p className="text-muted-foreground font-body">
            New courses are being added. Check back soon!
          </p>
        </motion.div>
      )}
    </div>
  );
}
