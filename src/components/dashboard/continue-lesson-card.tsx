"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";
import { Play, BookOpen } from "lucide-react";

interface ContinueLessonCardProps {
  courseTitle?: string;
  lessonTitle?: string;
  courseSlug?: string;
  lessonSlug?: string;
  progress?: number;
  totalExercises?: number;
  completedExercises?: number;
}

export function ContinueLessonCard({
  courseTitle = "JavaScript Quest: First Steps",
  lessonTitle = "Hello World!",
  courseSlug = "js-first-steps",
  lessonSlug = "hello-world",
  progress = 0,
  totalExercises = 3,
  completedExercises = 0,
}: ContinueLessonCardProps) {
  return (
    <motion.div
      className="rounded-2xl border border-border bg-card p-6 hover:shadow-lg transition-shadow"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.5 }}
    >
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
            <BookOpen className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground font-body uppercase tracking-wider">
              Continue Learning
            </p>
            <h3 className="font-display font-bold text-lg">{courseTitle}</h3>
          </div>
        </div>
      </div>

      <div className="bg-muted/50 rounded-xl p-4 mb-4">
        <p className="font-display font-semibold">{lessonTitle}</p>
        <p className="text-sm text-muted-foreground font-body mt-1">
          {completedExercises}/{totalExercises} exercises completed
        </p>
        <ProgressBar
          value={progress}
          variant="lesson"
          size="sm"
          className="mt-3"
        />
      </div>

      <Link href={`/courses/${courseSlug}/${lessonSlug}`}>
        <Button className="w-full" size="lg">
          <Play className="w-5 h-5" />
          {progress > 0 ? "Continue" : "Start Lesson"}
        </Button>
      </Link>
    </motion.div>
  );
}
