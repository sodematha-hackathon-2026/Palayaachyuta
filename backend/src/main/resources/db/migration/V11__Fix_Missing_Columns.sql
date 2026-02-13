-- V11__Fix_Missing_Columns.sql
-- Fix any missing columns that should have been added in previous migrations
-- This handles cases where migrations were repaired but changes weren't applied

-- ==========================================
-- DONATIONS TABLE FIXES
-- ==========================================

-- Add donor_pan column if missing
ALTER TABLE donations ADD COLUMN IF NOT EXISTS donor_pan VARCHAR(20);

-- Add order_id column if missing
ALTER TABLE donations ADD COLUMN IF NOT EXISTS order_id VARCHAR(100);

-- Add payment_id column if missing
ALTER TABLE donations ADD COLUMN IF NOT EXISTS payment_id VARCHAR(100);

-- Add receipt_url column if missing
ALTER TABLE donations ADD COLUMN IF NOT EXISTS receipt_url VARCHAR(500);

-- Migrate data from old column names if they exist
DO $$
BEGIN
    -- Migrate pan_number to donor_pan
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'donations' AND column_name = 'pan_number') THEN
        UPDATE donations SET donor_pan = pan_number WHERE donor_pan IS NULL AND pan_number IS NOT NULL;
    END IF;
    
    -- Migrate razorpay_order_id to order_id
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'donations' AND column_name = 'razorpay_order_id') THEN
        UPDATE donations SET order_id = razorpay_order_id WHERE order_id IS NULL AND razorpay_order_id IS NOT NULL;
    END IF;
    
    -- Migrate razorpay_payment_id to payment_id
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'donations' AND column_name = 'razorpay_payment_id') THEN
        UPDATE donations SET payment_id = razorpay_payment_id WHERE payment_id IS NULL AND razorpay_payment_id IS NOT NULL;
    END IF;
END $$;

-- ==========================================
-- CONTACT MESSAGES TABLE FIXES
-- ==========================================

-- Add ticket_id column if missing
ALTER TABLE contact_messages ADD COLUMN IF NOT EXISTS ticket_id VARCHAR(50);

-- Generate ticket_ids for any existing records without one
UPDATE contact_messages 
SET ticket_id = 'TKT-' || LPAD(id::TEXT, 10, '0')
WHERE ticket_id IS NULL;

-- Create unique index on ticket_id if not exists
CREATE UNIQUE INDEX IF NOT EXISTS idx_contact_ticket_id ON contact_messages(ticket_id);

-- ==========================================
-- USER_PROFILES TABLE FIXES
-- ==========================================

-- Ensure uid column exists (renamed from user_uid in V8)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'uid') THEN
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'user_uid') THEN
            ALTER TABLE user_profiles RENAME COLUMN user_uid TO uid;
        ELSE
            ALTER TABLE user_profiles ADD COLUMN uid VARCHAR(128);
        END IF;
    END IF;
END $$;

-- Ensure phone_number column exists
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'phone_number') THEN
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'phone') THEN
            ALTER TABLE user_profiles RENAME COLUMN phone TO phone_number;
        ELSE
            ALTER TABLE user_profiles ADD COLUMN phone_number VARCHAR(20);
        END IF;
    END IF;
END $$;

-- Add other missing columns
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS language VARCHAR(10) DEFAULT 'en';
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS postal_code VARCHAR(20);
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS country VARCHAR(100);
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS notifications_enabled BOOLEAN DEFAULT TRUE;
ALTER TABLE user_profiles ADD COLUMN IF NOT EXISTS metadata TEXT;

-- Migrate data from old column names if they exist
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'preferred_language') THEN
        UPDATE user_profiles SET language = preferred_language WHERE language IS NULL OR language = 'en';
    END IF;
    
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'user_profiles' AND column_name = 'pincode') THEN
        UPDATE user_profiles SET postal_code = pincode WHERE postal_code IS NULL;
    END IF;
END $$;

-- ==========================================
-- ROOM_BOOKINGS TABLE FIXES
-- ==========================================

-- Add booking_id column if missing
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'booking_id') THEN
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'booking_number') THEN
            ALTER TABLE room_bookings RENAME COLUMN booking_number TO booking_id;
        ELSE
            ALTER TABLE room_bookings ADD COLUMN booking_id VARCHAR(50);
            UPDATE room_bookings SET booking_id = 'RB-' || LPAD(id::TEXT, 6, '0') WHERE booking_id IS NULL;
        END IF;
    END IF;
END $$;

-- Add user info columns
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS user_name VARCHAR(100);
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS user_email VARCHAR(255);
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS user_phone VARCHAR(20);
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS room_type VARCHAR(20);
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS number_of_rooms INTEGER DEFAULT 1;
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS number_of_guests INTEGER DEFAULT 1;
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS number_of_nights INTEGER DEFAULT 1;
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS order_id VARCHAR(100);
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS payment_id VARCHAR(100);
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS receipt_url VARCHAR(500);
ALTER TABLE room_bookings ADD COLUMN IF NOT EXISTS cancellation_reason TEXT;

-- Migrate data from old columns
DO $$
BEGIN
    -- Migrate guest info to user info
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'guest_name') THEN
        UPDATE room_bookings SET user_name = guest_name WHERE user_name IS NULL AND guest_name IS NOT NULL;
    END IF;
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'guest_email') THEN
        UPDATE room_bookings SET user_email = guest_email WHERE user_email IS NULL AND guest_email IS NOT NULL;
    END IF;
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'guest_phone') THEN
        UPDATE room_bookings SET user_phone = guest_phone WHERE user_phone IS NULL AND guest_phone IS NOT NULL;
    END IF;
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'guest_count') THEN
        UPDATE room_bookings SET number_of_guests = guest_count WHERE number_of_guests IS NULL AND guest_count IS NOT NULL;
    END IF;
    
    -- Migrate razorpay columns
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'razorpay_order_id') THEN
        UPDATE room_bookings SET order_id = razorpay_order_id WHERE order_id IS NULL AND razorpay_order_id IS NOT NULL;
    END IF;
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'room_bookings' AND column_name = 'razorpay_payment_id') THEN
        UPDATE room_bookings SET payment_id = razorpay_payment_id WHERE payment_id IS NULL AND razorpay_payment_id IS NOT NULL;
    END IF;
END $$;

-- Calculate number_of_nights from dates
UPDATE room_bookings 
SET number_of_nights = check_out_date - check_in_date
WHERE number_of_nights IS NULL OR number_of_nights = 1;

-- Populate room_type from rooms table
UPDATE room_bookings rb
SET room_type = r.room_type
FROM rooms r
WHERE rb.room_id = r.id AND rb.room_type IS NULL;

-- ==========================================
-- SEVA_BOOKINGS TABLE FIXES
-- ==========================================

-- Add booking_id if missing
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'booking_id') THEN
        IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'booking_number') THEN
            ALTER TABLE seva_bookings RENAME COLUMN booking_number TO booking_id;
        ELSE
            ALTER TABLE seva_bookings ADD COLUMN booking_id VARCHAR(50);
            UPDATE seva_bookings SET booking_id = 'SB-' || LPAD(id::TEXT, 6, '0') WHERE booking_id IS NULL;
        END IF;
    END IF;
END $$;

-- Add columns if missing
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS user_name VARCHAR(100);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS user_email VARCHAR(255);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS user_phone VARCHAR(20);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS seva_name VARCHAR(100);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS devotee_names TEXT;
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS gotram VARCHAR(100);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS nakshatram VARCHAR(100);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS total_amount DECIMAL(10, 2);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS order_id VARCHAR(100);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS payment_id VARCHAR(100);
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS cancellation_reason TEXT;
ALTER TABLE seva_bookings ADD COLUMN IF NOT EXISTS special_requests TEXT;

-- Migrate data from old columns
DO $$
BEGIN
    -- Migrate devotee_name to devotee_names (as JSON array)
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'devotee_name') THEN
        UPDATE seva_bookings SET devotee_names = '["' || devotee_name || '"]' 
        WHERE devotee_names IS NULL AND devotee_name IS NOT NULL;
    END IF;
    
    -- Migrate gotra to gotram
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'gotra') THEN
        UPDATE seva_bookings SET gotram = gotra WHERE gotram IS NULL AND gotra IS NOT NULL;
    END IF;
    
    -- Migrate nakshatra to nakshatram
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'nakshatra') THEN
        UPDATE seva_bookings SET nakshatram = nakshatra WHERE nakshatram IS NULL AND nakshatra IS NOT NULL;
    END IF;
    
    -- Migrate amount to total_amount
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'amount') THEN
        UPDATE seva_bookings SET total_amount = amount WHERE total_amount IS NULL AND amount IS NOT NULL;
    END IF;
    
    -- Migrate razorpay columns
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'razorpay_order_id') THEN
        UPDATE seva_bookings SET order_id = razorpay_order_id WHERE order_id IS NULL AND razorpay_order_id IS NOT NULL;
    END IF;
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'seva_bookings' AND column_name = 'razorpay_payment_id') THEN
        UPDATE seva_bookings SET payment_id = razorpay_payment_id WHERE payment_id IS NULL AND razorpay_payment_id IS NOT NULL;
    END IF;
END $$;

-- Populate seva_name from sevas table
UPDATE seva_bookings sb
SET seva_name = s.name
FROM sevas s
WHERE sb.seva_id = s.id AND sb.seva_name IS NULL;

-- ==========================================
-- GALLERY_PHOTOS TABLE FIXES
-- ==========================================

-- Add taken_at column if missing
ALTER TABLE gallery_photos ADD COLUMN IF NOT EXISTS taken_at TIMESTAMP;

-- ==========================================
-- UPDATE INDEXES
-- ==========================================

-- User profiles indexes
DROP INDEX IF EXISTS idx_user_profile_uid;
DROP INDEX IF EXISTS idx_user_profile_phone;
CREATE INDEX IF NOT EXISTS idx_user_uid ON user_profiles(uid);
CREATE INDEX IF NOT EXISTS idx_user_phone ON user_profiles(phone_number);

-- Room bookings indexes
CREATE INDEX IF NOT EXISTS idx_room_booking_id ON room_bookings(booking_id);

-- Seva bookings indexes
CREATE INDEX IF NOT EXISTS idx_seva_booking_id ON seva_bookings(booking_id);

