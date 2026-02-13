-- V14__Fix_QuizResults_Missing_Columns.sql
-- Add remaining missing columns to quiz_results table

-- Add created_at column if missing
ALTER TABLE quiz_results ADD COLUMN IF NOT EXISTS created_at TIMESTAMP NOT NULL DEFAULT NOW();

-- Add user_name column if missing
ALTER TABLE quiz_results ADD COLUMN IF NOT EXISTS user_name VARCHAR(100);

-- Add total_points column if missing  
ALTER TABLE quiz_results ADD COLUMN IF NOT EXISTS total_points INTEGER NOT NULL DEFAULT 0;

-- Add correct_answers column if missing
ALTER TABLE quiz_results ADD COLUMN IF NOT EXISTS correct_answers INTEGER NOT NULL DEFAULT 0;

-- Add total_questions column if missing
ALTER TABLE quiz_results ADD COLUMN IF NOT EXISTS total_questions INTEGER NOT NULL DEFAULT 0;

-- Add time_taken column if missing
ALTER TABLE quiz_results ADD COLUMN IF NOT EXISTS time_taken INTEGER NOT NULL DEFAULT 0;

-- Add submitted_at column if missing
ALTER TABLE quiz_results ADD COLUMN IF NOT EXISTS submitted_at TIMESTAMP NOT NULL DEFAULT NOW();
