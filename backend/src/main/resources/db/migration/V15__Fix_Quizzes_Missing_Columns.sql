-- V15__Fix_Quizzes_Missing_Columns.sql
-- Add missing columns to quizzes table

-- Add question_count column if missing
ALTER TABLE quizzes ADD COLUMN IF NOT EXISTS question_count INTEGER NOT NULL DEFAULT 0;

-- Add total_points column if missing
ALTER TABLE quizzes ADD COLUMN IF NOT EXISTS total_points INTEGER NOT NULL DEFAULT 0;
