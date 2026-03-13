-- ═══════════════════════════════════════════════
-- MIGRATION 002 — Logic & Reasoning Exercise Types
-- ═══════════════════════════════════════════════

-- New exercise types for logic puzzles
ALTER TYPE exercise_type ADD VALUE IF NOT EXISTS 'pattern_match';
ALTER TYPE exercise_type ADD VALUE IF NOT EXISTS 'sequence_order';

-- Logic language for non-code courses
ALTER TYPE coding_language ADD VALUE IF NOT EXISTS 'logic';

-- Puzzle lesson type
ALTER TYPE lesson_type ADD VALUE IF NOT EXISTS 'puzzle';
