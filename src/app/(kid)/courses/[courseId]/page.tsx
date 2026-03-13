"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "motion/react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, CheckCircle2, Circle, Clock, Play, Zap } from "lucide-react";
import type { Course, Lesson } from "@/types/database";

export default function CourseDetailPage() {
  const params = useParams();
  const courseSlug = params.courseId as string;
  const [course, setCourse] = useState<Course | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const supabase = createClient();

  useEffect(() => {
    async function fetchCourse() {
      const { data: courseData } = await supabase
        .from("courses")
        .select("*")
        .eq("slug", courseSlug)
        .single();

      if (courseData) {
        setCourse(courseData);
        const { data: lessonData } = await supabase
          .from("lessons")
          .select("*")
          .eq("course_id", courseData.id)
          .order("sort_order");

        if (lessonData) setLessons(lessonData);
      }
      setIsLoading(false);
    }

    fetchCourse();
  }, [supabase, courseSlug]);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <Skeleton className="h-8 w-32" />
        <Skeleton className="h-40" />
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-24" />
        ))}
      </div>
    );
  }

  if (!course) {
    return (
      <div className="text-center py-16">
        <span className="text-6xl mb-4 block">🔍</span>
        <h2 className="text-2xl font-display font-bold mb-2">Course not found</h2>
        <Link href="/courses">
          <Button variant="ghost">Back to Courses</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Back button */}
      <Link
        href="/courses"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground font-display font-semibold mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        All Courses
      </Link>

      {/* Course header */}
      <motion.div
        className="rounded-3xl bg-gradient-to-br from-primary/10 via-accent/5 to-secondary/10 border border-primary/20 p-8 mb-8"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-start justify-between mb-4">
          <Badge>{course.difficulty}</Badge>
          <span className="text-sm font-display font-bold text-secondary flex items-center gap-1">
            <Zap className="w-4 h-4" />
            {course.total_xp} XP
          </span>
        </div>
        <h1 className="text-3xl font-display font-bold mb-2">{course.title}</h1>
        <p className="text-muted-foreground font-body text-lg">{course.description}</p>
        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground font-body">
          <span className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            {lessons.length} lessons
          </span>
        </div>
      </motion.div>

      {/* Lessons list */}
      <div className="space-y-3">
        <h2 className="text-xl font-display font-bold mb-4">Lessons</h2>
        {lessons.map((lesson, i) => {
          const isCompleted = false; // Will be from progress data
          const isFirst = i === 0;

          return (
            <motion.div
              key={lesson.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.08 }}
            >
              <Link href={`/courses/${courseSlug}/${lesson.slug}`}>
                <Card variant="interactive" className="!p-4">
                  <div className="flex items-center gap-4">
                    <div className="flex-shrink-0">
                      {isCompleted ? (
                        <CheckCircle2 className="w-8 h-8 text-success" />
                      ) : (
                        <Circle className="w-8 h-8 text-muted-foreground/30" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-bold truncate">
                        {lesson.title}
                      </h3>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground font-body mt-0.5">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          ~{lesson.estimated_minutes} min
                        </span>
                        <span className="flex items-center gap-1 text-secondary font-bold">
                          <Zap className="w-3 h-3" />
                          {lesson.xp_reward} XP
                        </span>
                      </div>
                    </div>
                    {isFirst && !isCompleted && (
                      <Button size="sm" className="flex-shrink-0">
                        <Play className="w-4 h-4" />
                        Start
                      </Button>
                    )}
                  </div>
                </Card>
              </Link>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
