import type { Exercise, Lesson, Course } from "./database";

export interface CourseWithProgress extends Course {
  completed_lessons: number;
  total_xp_earned: number;
}

export interface LessonWithExercises extends Lesson {
  exercises: Exercise[];
}

export interface CourseDetail extends Course {
  lessons: LessonWithExercises[];
}

export interface SandboxResult {
  output: string;
  error: string | null;
  executionTime: number;
  passed: boolean;
}

export interface ExerciseSubmission {
  exercise_id: string;
  code: string;
  language: string;
  result: SandboxResult;
}
