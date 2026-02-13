-- V7__Add_Missing_Columns.sql
-- Add missing columns and rename columns to align entities with database schema

-- ==========================================
-- CONTACT MESSAGES TABLE
-- ==========================================

-- Add ticket_id column to contact_messages
ALTER TABLE contact_messages ADD COLUMN IF NOT EXISTS ticket_id VARCHAR(50);

-- Create unique index on ticket_id
CREATE UNIQUE INDEX IF NOT EXISTS idx_contact_ticket_id ON contact_messages(ticket_id);

-- Update existing records with generated ticket_ids if any exist without one
UPDATE contact_messages 
SET ticket_id = 'TKT-' || LPAD(id::TEXT, 10, '0')
WHERE ticket_id IS NULL;

-- Make ticket_id NOT NULL after populating existing records
ALTER TABLE contact_messages ALTER COLUMN ticket_id SET NOT NULL;

-- ==========================================
-- DONATIONS TABLE
-- ==========================================

-- Rename pan_number to donor_pan (if pan_number exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'donations' AND column_name = 'pan_number') THEN
        ALTER TABLE donations RENAME COLUMN pan_number TO donor_pan;
    END IF;
END $$;

-- Add donor_pan if it doesn't exist (after potential rename)
ALTER TABLE donations ADD COLUMN IF NOT EXISTS donor_pan VARCHAR(20);

-- Rename razorpay_order_id to order_id (if exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'donations' AND column_name = 'razorpay_order_id') THEN
        ALTER TABLE donations RENAME COLUMN razorpay_order_id TO order_id;
    END IF;
END $$;

-- Rename razorpay_payment_id to payment_id (if exists)
DO $$
BEGIN
    IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_name = 'donations' AND column_name = 'razorpay_payment_id') THEN
        ALTER TABLE donations RENAME COLUMN razorpay_payment_id TO payment_id;
    END IF;
END $$;

-- Add order_id and payment_id if they don't exist (after potential rename)
ALTER TABLE donations ADD COLUMN IF NOT EXISTS order_id VARCHAR(100);
ALTER TABLE donations ADD COLUMN IF NOT EXISTS payment_id VARCHAR(100);

-- Add receipt_url column
ALTER TABLE donations ADD COLUMN IF NOT EXISTS receipt_url VARCHAR(500);

-- Drop razorpay_signature column if exists (not needed in entity)
ALTER TABLE donations DROP COLUMN IF EXISTS razorpay_signature;

-- Drop completed_at column if exists (not needed in entity, using updated_at)
ALTER TABLE donations DROP COLUMN IF EXISTS completed_at;

-- Update payment_status check constraint to include PAID
ALTER TABLE donations DROP CONSTRAINT IF EXISTS chk_donation_status;
ALTER TABLE donations ADD CONSTRAINT chk_donation_status 
    CHECK (payment_status IN ('PENDING', 'COMPLETED', 'PAID', 'FAILED', 'REFUNDED'));
