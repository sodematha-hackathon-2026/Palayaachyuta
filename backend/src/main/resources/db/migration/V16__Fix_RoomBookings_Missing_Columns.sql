-- V16__Fix_RoomBookings_Missing_Columns.sql
-- Add missing columns to room_bookings table

-- Add confirmed_at column if missing
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS confirmed_at TIMESTAMP;

-- Add cancelled_at column if missing
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS cancelled_at TIMESTAMP;

-- Add special_requests column if missing
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS special_requests TEXT;
