-- ═══════════════════════════════════════════════
-- CodeQuest Database Schema
-- ═══════════════════════════════════════════════

-- Enums
CREATE TYPE user_role AS ENUM ('kid', 'parent');
CREATE TYPE difficulty_level AS ENUM ('beginner', 'intermediate', 'advanced');
CREATE TYPE lesson_type AS ENUM ('block_coding', 'text_coding', 'story', 'quiz');
CREATE TYPE exercise_type AS ENUM ('fill_blank', 'fix_bug', 'build_scratch', 'multiple_choice', 'drag_drop');
CREATE TYPE progress_status AS ENUM ('not_started', 'in_progress', 'completed');
CREATE TYPE badge_rarity AS ENUM ('common', 'rare', 'epic', 'legendary');
CREATE TYPE coding_language AS ENUM ('javascript', 'python', 'html_css');
CREATE TYPE theme_choice AS ENUM ('adventure', 'space');

-- ═══════════════════════════════════════════════
-- PROFILES (extends auth.users)
-- ═══════════════════════════════════════════════
CREATE TABLE profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  role user_role NOT NULL DEFAULT 'kid',
  display_name TEXT NOT NULL DEFAULT '',
  avatar_id TEXT NOT NULL DEFAULT 'byte',
  date_of_birth DATE,
  grade SMALLINT DEFAULT 5 CHECK (grade BETWEEN 3 AND 7),
  difficulty_level difficulty_level NOT NULL DEFAULT 'beginner',
  xp INTEGER NOT NULL DEFAULT 0,
  level SMALLINT NOT NULL DEFAULT 1,
  streak_count INTEGER NOT NULL DEFAULT 0,
  streak_last_date DATE,
  freeze_tokens SMALLINT NOT NULL DEFAULT 1,
  sound_enabled BOOLEAN NOT NULL DEFAULT TRUE,
  theme theme_choice NOT NULL DEFAULT 'adventure',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══════════════════════════════════════════════
-- PARENT-CHILD LINKS
-- ═══════════════════════════════════════════════
CREATE TABLE parent_child_links (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  parent_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  child_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  consent_given_at TIMESTAMPTZ,
  consent_method TEXT,
  daily_time_limit_minutes SMALLINT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(parent_id, child_id)
);

-- ═══════════════════════════════════════════════
-- COURSES
-- ═══════════════════════════════════════════════
CREATE TABLE courses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  slug TEXT NOT NULL UNIQUE,
  language coding_language NOT NULL DEFAULT 'javascript',
  min_grade SMALLINT NOT NULL DEFAULT 3,
  max_grade SMALLINT NOT NULL DEFAULT 7,
  difficulty difficulty_level NOT NULL DEFAULT 'beginner',
  sort_order SMALLINT NOT NULL DEFAULT 0,
  is_published BOOLEAN NOT NULL DEFAULT FALSE,
  thumbnail_url TEXT,
  total_lessons SMALLINT NOT NULL DEFAULT 0,
  total_xp INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══════════════════════════════════════════════
-- LESSONS
-- ═══════════════════════════════════════════════
CREATE TABLE lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  slug TEXT NOT NULL,
  sort_order SMALLINT NOT NULL DEFAULT 0,
  lesson_type lesson_type NOT NULL DEFAULT 'text_coding',
  content_json JSONB NOT NULL DEFAULT '{}',
  estimated_minutes SMALLINT NOT NULL DEFAULT 10,
  xp_reward INTEGER NOT NULL DEFAULT 50,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(course_id, slug)
);

-- ═══════════════════════════════════════════════
-- EXERCISES
-- ═══════════════════════════════════════════════
CREATE TABLE exercises (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  sort_order SMALLINT NOT NULL DEFAULT 0,
  type exercise_type NOT NULL DEFAULT 'build_scratch',
  instructions_md TEXT NOT NULL DEFAULT '',
  starter_code TEXT NOT NULL DEFAULT '',
  solution_code TEXT NOT NULL DEFAULT '',
  test_cases_json JSONB NOT NULL DEFAULT '[]',
  hints_json JSONB NOT NULL DEFAULT '[]',
  xp_reward INTEGER NOT NULL DEFAULT 25,
  hint_xp_cost INTEGER NOT NULL DEFAULT 5,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══════════════════════════════════════════════
-- PROGRESS
-- ═══════════════════════════════════════════════
CREATE TABLE progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  course_id UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES lessons(id) ON DELETE CASCADE,
  exercise_id UUID REFERENCES exercises(id) ON DELETE CASCADE,
  status progress_status NOT NULL DEFAULT 'not_started',
  score SMALLINT NOT NULL DEFAULT 0,
  attempts SMALLINT NOT NULL DEFAULT 0,
  hints_used SMALLINT NOT NULL DEFAULT 0,
  xp_earned INTEGER NOT NULL DEFAULT 0,
  time_spent_seconds INTEGER NOT NULL DEFAULT 0,
  completed_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══════════════════════════════════════════════
-- BADGES
-- ═══════════════════════════════════════════════
CREATE TABLE badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  description TEXT NOT NULL DEFAULT '',
  icon_url TEXT NOT NULL DEFAULT '',
  rarity badge_rarity NOT NULL DEFAULT 'common',
  condition_json JSONB NOT NULL DEFAULT '{}'
);

CREATE TABLE user_badges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  badge_id UUID NOT NULL REFERENCES badges(id) ON DELETE CASCADE,
  earned_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

-- ═══════════════════════════════════════════════
-- DAILY CHALLENGES
-- ═══════════════════════════════════════════════
CREATE TABLE daily_challenges (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  date DATE NOT NULL UNIQUE,
  exercise_id UUID NOT NULL REFERENCES exercises(id) ON DELETE CASCADE,
  bonus_xp INTEGER NOT NULL DEFAULT 50
);

-- ═══════════════════════════════════════════════
-- ACTIVITY LOG
-- ═══════════════════════════════════════════════
CREATE TABLE activity_log (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES profiles(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL,
  metadata_json JSONB NOT NULL DEFAULT '{}',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ═══════════════════════════════════════════════
-- INDEXES
-- ═══════════════════════════════════════════════
CREATE INDEX idx_profiles_role ON profiles(role);
CREATE INDEX idx_parent_child_parent ON parent_child_links(parent_id);
CREATE INDEX idx_parent_child_child ON parent_child_links(child_id);
CREATE INDEX idx_courses_published ON courses(is_published, sort_order);
CREATE INDEX idx_lessons_course ON lessons(course_id, sort_order);
CREATE INDEX idx_exercises_lesson ON exercises(lesson_id, sort_order);
CREATE INDEX idx_progress_user ON progress(user_id);
CREATE INDEX idx_progress_user_course ON progress(user_id, course_id);
CREATE INDEX idx_progress_user_lesson ON progress(user_id, lesson_id);
CREATE INDEX idx_user_badges_user ON user_badges(user_id);
CREATE INDEX idx_activity_user ON activity_log(user_id, created_at DESC);
CREATE INDEX idx_daily_challenges_date ON daily_challenges(date);

-- ═══════════════════════════════════════════════
-- TRIGGERS
-- ═══════════════════════════════════════════════

-- Auto-create profile on signup
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO profiles (id, role, display_name)
  VALUES (
    NEW.id,
    COALESCE((NEW.raw_user_meta_data->>'role')::user_role, 'kid'),
    COALESCE(NEW.raw_user_meta_data->>'display_name', 'Coder')
  );
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Auto-update updated_at
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER profiles_updated_at
  BEFORE UPDATE ON profiles
  FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- ═══════════════════════════════════════════════
-- ROW LEVEL SECURITY
-- ═══════════════════════════════════════════════

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE parent_child_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;
ALTER TABLE lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE exercises ENABLE ROW LEVEL SECURITY;
ALTER TABLE progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_badges ENABLE ROW LEVEL SECURITY;
ALTER TABLE daily_challenges ENABLE ROW LEVEL SECURITY;
ALTER TABLE activity_log ENABLE ROW LEVEL SECURITY;

-- Profiles
CREATE POLICY "Users read own profile"
  ON profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Users update own profile"
  ON profiles FOR UPDATE USING (auth.uid() = id);
CREATE POLICY "Parents read children profiles"
  ON profiles FOR SELECT USING (
    id IN (SELECT child_id FROM parent_child_links WHERE parent_id = auth.uid())
  );

-- Parent-child links
CREATE POLICY "Parents manage own links"
  ON parent_child_links FOR ALL USING (parent_id = auth.uid());
CREATE POLICY "Children read own links"
  ON parent_child_links FOR SELECT USING (child_id = auth.uid());

-- Courses, Lessons, Exercises — public read for authenticated
CREATE POLICY "Authenticated read courses"
  ON courses FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Authenticated read lessons"
  ON lessons FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Authenticated read exercises"
  ON exercises FOR SELECT TO authenticated USING (TRUE);

-- Progress
CREATE POLICY "Users manage own progress"
  ON progress FOR ALL USING (user_id = auth.uid());
CREATE POLICY "Parents read child progress"
  ON progress FOR SELECT USING (
    user_id IN (SELECT child_id FROM parent_child_links WHERE parent_id = auth.uid())
  );

-- Badges
CREATE POLICY "Authenticated read badges"
  ON badges FOR SELECT TO authenticated USING (TRUE);
CREATE POLICY "Users read own earned badges"
  ON user_badges FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Users insert own badges"
  ON user_badges FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Parents read child badges"
  ON user_badges FOR SELECT USING (
    user_id IN (SELECT child_id FROM parent_child_links WHERE parent_id = auth.uid())
  );

-- Daily challenges
CREATE POLICY "Authenticated read daily challenges"
  ON daily_challenges FOR SELECT TO authenticated USING (TRUE);

-- Activity log
CREATE POLICY "Users insert own activity"
  ON activity_log FOR INSERT WITH CHECK (user_id = auth.uid());
CREATE POLICY "Users read own activity"
  ON activity_log FOR SELECT USING (user_id = auth.uid());
CREATE POLICY "Parents read child activity"
  ON activity_log FOR SELECT USING (
    user_id IN (SELECT child_id FROM parent_child_links WHERE parent_id = auth.uid())
  );
