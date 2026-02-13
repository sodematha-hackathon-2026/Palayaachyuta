-- V8__Schema_Alignment.sql
-- Align database schema with JPA entity definitions
-- This migration adds/renames columns to match entity field mappings

-- ==========================================
-- USER_PROFILES TABLE ALIGNMENT
-- ==========================================

-- Rename user_uid to uid (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'user_uid') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'uid') THEN
        ALTER TABLE user_profiles RENAME COLUMN user_uid TO uid;
    END IF;
END $$;

-- Rename phone to phone_number (to match entity @Column annotation)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'phone') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'phone_number') THEN
        ALTER TABLE user_profiles RENAME COLUMN phone TO phone_number;
    END IF;
END $$;

-- Rename preferred_language to language (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'preferred_language') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'language') THEN
        ALTER TABLE user_profiles RENAME COLUMN preferred_language TO language;
    END IF;
END $$;

-- Rename pincode to postal_code (to match entity @Column annotation)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'pincode') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'postal_code') THEN
        ALTER TABLE user_profiles RENAME COLUMN pincode TO postal_code;
    END IF;
END $$;

-- Add country column if not exists
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS country VARCHAR(100);

-- Add notifications_enabled column if not exists
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS notifications_enabled BOOLEAN DEFAULT TRUE;

-- Add metadata column if not exists
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS metadata TEXT;

-- Update indexes for renamed columns
DROP INDEX IF EXISTS idx_user_profile_uid;
DROP INDEX IF EXISTS idx_user_profile_phone;
CREATE INDEX IF NOT EXISTS idx_user_uid ON user_profiles(uid);
CREATE INDEX IF NOT EXISTS idx_user_phone ON user_profiles(phone_number);

-- ==========================================
-- ROOM_BOOKINGS TABLE ALIGNMENT
-- ==========================================

-- Rename booking_number to booking_id (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'booking_number') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'booking_id') THEN
        ALTER TABLE room_bookings RENAME COLUMN booking_number TO booking_id;
    END IF;
END $$;

-- Add user_name column if not exists
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS user_name VARCHAR(100);

-- Add user_email column if not exists  
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS user_email VARCHAR(255);

-- Add user_phone column if not exists
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS user_phone VARCHAR(20);

-- Add room_type column if not exists
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS room_type VARCHAR(20);

-- Add number_of_rooms column if not exists
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS number_of_rooms INTEGER DEFAULT 1;

-- Add number_of_guests column if not exists (migrate from guest_count if exists)
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS number_of_guests INTEGER DEFAULT 1;
UPDATE room_bookings SET number_of_guests = guest_count WHERE number_of_guests IS NULL AND guest_count IS NOT NULL;

-- Add number_of_nights column if not exists
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS number_of_nights INTEGER DEFAULT 1;

-- Rename razorpay_order_id to order_id (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'razorpay_order_id') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'order_id') THEN
        ALTER TABLE room_bookings RENAME COLUMN razorpay_order_id TO order_id;
    END IF;
END $$;

-- Rename razorpay_payment_id to payment_id (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'razorpay_payment_id') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'payment_id') THEN
        ALTER TABLE room_bookings RENAME COLUMN razorpay_payment_id TO payment_id;
    END IF;
END $$;

-- Add receipt_url column if not exists
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS receipt_url VARCHAR(500);

-- Add cancellation_reason column if not exists
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS cancellation_reason TEXT;

-- Migrate data from guest_name/guest_email/guest_phone to user_name/user_email/user_phone
UPDATE room_bookings SET 
    user_name = COALESCE(user_name, guest_name),
    user_email = COALESCE(user_email, guest_email),
    user_phone = COALESCE(user_phone, guest_phone)
WHERE user_name IS NULL OR user_email IS NULL OR user_phone IS NULL;

-- Update room_type from room if available
UPDATE room_bookings rb
SET room_type = r.room_type
FROM rooms r
WHERE rb.room_id = r.id AND rb.room_type IS NULL;

-- Calculate number_of_nights from dates
UPDATE room_bookings 
SET number_of_nights = check_out_date - check_in_date
WHERE number_of_nights IS NULL OR number_of_nights = 1;

-- Update indexes for renamed columns
DROP INDEX IF EXISTS idx_booking_number;
CREATE INDEX IF NOT EXISTS idx_room_booking_id ON room_bookings(booking_id);

-- ==========================================
-- SEVA_BOOKINGS TABLE ALIGNMENT
-- ==========================================

-- Rename booking_number to booking_id (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'booking_number') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'booking_id') THEN
        ALTER TABLE seva_bookings RENAME COLUMN booking_number TO booking_id;
    END IF;
END $$;

-- Add user_name column if not exists
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS user_name VARCHAR(100);

-- Add user_email column if not exists
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS user_email VARCHAR(255);

-- Add user_phone column if not exists
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS user_phone VARCHAR(20);

-- Add seva_name column if not exists
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS seva_name VARCHAR(100);

-- Rename devotee_name to devotee_names (for JSON array of names)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'devotee_name') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'devotee_names') THEN
        -- Convert single devotee_name to JSON array format
        ALTER TABLE seva_bookings ADD COLUMN devotee_names TEXT;
        UPDATE seva_bookings SET devotee_names = '["' || devotee_name || '"]' WHERE devotee_name IS NOT NULL;
    END IF;
END $$;

-- Add devotee_names if doesn't exist yet
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS devotee_names TEXT;

-- Rename gotra to gotram (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'gotra') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'gotram') THEN
        ALTER TABLE seva_bookings RENAME COLUMN gotra TO gotram;
    END IF;
END $$;

-- Rename nakshatra to nakshatram (to match entity field)  
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'nakshatra') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'nakshatram') THEN
        ALTER TABLE seva_bookings RENAME COLUMN nakshatra TO nakshatram;
    END IF;
END $$;

-- Rename amount to total_amount (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'amount') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'total_amount') THEN
        ALTER TABLE seva_bookings RENAME COLUMN amount TO total_amount;
    END IF;
END $$;

-- Rename razorpay_order_id to order_id (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'razorpay_order_id') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'order_id') THEN
        ALTER TABLE seva_bookings RENAME COLUMN razorpay_order_id TO order_id;
    END IF;
END $$;

-- Rename razorpay_payment_id to payment_id (to match entity field)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'razorpay_payment_id') 
       AND NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'payment_id') THEN
        ALTER TABLE seva_bookings RENAME COLUMN razorpay_payment_id TO payment_id;
    END IF;
END $$;

-- Add cancellation_reason column if not exists
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS cancellation_reason TEXT;

-- Add special_requests column if not exists
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS special_requests TEXT;

-- Populate seva_name from seva table
UPDATE seva_bookings sb
SET seva_name = s.name
FROM sevas s
WHERE sb.seva_id = s.id AND sb.seva_name IS NULL;

-- Update check constraints
ALTER TABLE seva_bookings DROP CONSTRAINT IF EXISTS chk_seva_booking_status;
ALTER TABLE seva_bookings ADD CONSTRAINT chk_seva_booking_status 
    CHECK (status IN ('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED', 'CHECKED_IN', 'CHECKED_OUT', 'NO_SHOW'));

ALTER TABLE seva_bookings DROP CONSTRAINT IF EXISTS chk_seva_payment_status;
ALTER TABLE seva_bookings ADD CONSTRAINT chk_seva_payment_status 
    CHECK (payment_status IN ('PENDING', 'COMPLETED', 'PAID', 'FAILED', 'REFUNDED'));

-- Update indexes
DROP INDEX IF EXISTS idx_seva_booking_number;
CREATE INDEX IF NOT EXISTS idx_seva_booking_id ON seva_bookings(booking_id);

-- ==========================================
-- PAYMENTS TABLE ALIGNMENT
-- ==========================================

-- Add paid_at column if not exists
ALTER TABLE payments ADD COLUMN IF NOT EXISTS paid_at TIMESTAMP;

-- ==========================================
-- STOTRAS_CONTENT TABLE ALIGNMENT
-- ==========================================

-- Add translations columns if not exist
ALTER TABLE stotras_content ADD COLUMN IF NOT EXISTS transliteration TEXT;
ALTER TABLE stotras_content ADD COLUMN IF NOT EXISTS translation_en TEXT;

-- ==========================================
-- Additional Status Values for Constraints
-- ==========================================

-- Update room_bookings payment_status constraint to include PAID
ALTER TABLE room_bookings DROP CONSTRAINT IF EXISTS chk_payment_status;
ALTER TABLE room_bookings ADD CONSTRAINT chk_payment_status 
    CHECK (payment_status IN ('PENDING', 'COMPLETED', 'PAID', 'FAILED', 'REFUNDED'));

