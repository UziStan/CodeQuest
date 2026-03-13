export type UserRole = "kid" | "parent";
export type DifficultyLevel = "beginner" | "intermediate" | "advanced";
export type LessonType = "block_coding" | "text_coding" | "story" | "quiz" | "puzzle";
export type ExerciseType =
  | "fill_blank"
  | "fix_bug"
  | "build_scratch"
  | "multiple_choice"
  | "drag_drop"
  | "pattern_match"
  | "sequence_order";
export type ProgressStatus = "not_started" | "in_progress" | "completed";
export type BadgeRarity = "common" | "rare" | "epic" | "legendary";
export type ThemeChoice = "adventure" | "space";
export type CodingLanguage = "javascript" | "python" | "html_css" | "logic";

export interface Profile {
  id: string;
  role: UserRole;
  display_name: string;
  avatar_id: string;
  date_of_birth: string | null;
  grade: number;
  difficulty_level: DifficultyLevel;
  xp: number;
  level: number;
  streak_count: number;
  streak_last_date: string | null;
  freeze_tokens: number;
  sound_enabled: boolean;
  theme: ThemeChoice;
  created_at: string;
  updated_at: string;
}

export interface ParentChildLink {
  id: string;
  parent_id: string;
  child_id: string;
  consent_given_at: string | null;
  consent_method: string | null;
  daily_time_limit_minutes: number | null;
  created_at: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  slug: string;
  language: CodingLanguage;
  min_grade: number;
  max_grade: number;
  difficulty: DifficultyLevel;
  sort_order: number;
  is_published: boolean;
  thumbnail_url: string | null;
  total_lessons: number;
  total_xp: number;
}

export interface Lesson {
  id: string;
  course_id: string;
  title: string;
  slug: string;
  sort_order: number;
  lesson_type: LessonType;
  content_json: Record<string, unknown>;
  estimated_minutes: number;
  xp_reward: number;
}

export interface Exercise {
  id: string;
  lesson_id: string;
  sort_order: number;
  type: ExerciseType;
  instructions_md: string;
  starter_code: string;
  solution_code: string;
  test_cases_json: TestCase[];
  hints_json: string[];
  xp_reward: number;
  hint_xp_cost: number;
}

export interface TestCase {
  input: string;
  expected_output: string;
  description?: string;
}

export interface Progress {
  id: string;
  user_id: string;
  course_id: string;
  lesson_id: string;
  exercise_id: string | null;
  status: ProgressStatus;
  score: number;
  attempts: number;
  hints_used: number;
  xp_earned: number;
  time_spent_seconds: number;
  completed_at: string | null;
  created_at: string;
}

export interface Badge {
  id: string;
  slug: string;
  title: string;
  description: string;
  icon_url: string;
  rarity: BadgeRarity;
  condition_json: Record<string, unknown>;
}

export interface UserBadge {
  id: string;
  user_id: string;
  badge_id: string;
  earned_at: string;
  badge?: Badge;
}

export interface DailyChallenge {
  id: string;
  date: string;
  exercise_id: string;
  bonus_xp: number;
  exercise?: Exercise;
}

export interface ActivityLog {
  id: string;
  user_id: string;
  event_type: string;
  metadata_json: Record<string, unknown>;
  created_at: string;
}
