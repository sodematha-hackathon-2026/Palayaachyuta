-- V13__Add_QuizResults_Answers_Column.sql
-- Add answers column to quiz_results table

-- Add answers column if missing
ALTER TABLE quiz_results ADD COLUMN IF NOT EXISTS answers TEXT;
