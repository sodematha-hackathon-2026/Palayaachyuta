-- V12__Add_Gallery_Photos_TakenAt.sql
-- Add taken_at column to gallery_photos table

-- Add taken_at column if missing
ALTER TABLE gallery_photos ADD COLUMN IF NOT EXISTS taken_at TIMESTAMP;
