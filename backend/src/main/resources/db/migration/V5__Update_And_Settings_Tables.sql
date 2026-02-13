-- V5: Update existing tables and add missing columns
-- Migration for Sode Matha App

-- ====================
-- UPDATE ANNOUNCEMENTS TABLE
-- ====================
ALTER TABLE announcements 
    ADD COLUMN IF NOT EXISTS title_kannada VARCHAR(255),
    ADD COLUMN IF NOT EXISTS content_kannada TEXT,
    ADD COLUMN IF NOT EXISTS category VARCHAR(50),
    ADD COLUMN IF NOT EXISTS is_pinned BOOLEAN NOT NULL DEFAULT FALSE;

-- Rename priority to category if needed, or just use the new category column
UPDATE announcements SET category = priority WHERE category IS NULL;

CREATE INDEX IF NOT EXISTS idx_announcement_pinned ON announcements(is_pinned);
CREATE INDEX IF NOT EXISTS idx_announcement_category ON announcements(category);

-- ====================
-- UPDATE ARTIFACTS TABLE
-- ====================
ALTER TABLE artifacts 
    ADD COLUMN IF NOT EXISTS title_kannada VARCHAR(255),
    ADD COLUMN IF NOT EXISTS description_kannada TEXT,
    ADD COLUMN IF NOT EXISTS display_order INTEGER DEFAULT 0;

CREATE INDEX IF NOT EXISTS idx_artifact_order ON artifacts(display_order);

-- ====================
-- UPDATE STOTRAS TABLE
-- ====================
ALTER TABLE stotras_content 
    ADD COLUMN IF NOT EXISTS stotra_name_kannada VARCHAR(255),
    ADD COLUMN IF NOT EXISTS content_text_kannada TEXT;

-- ====================
-- UPDATE PANCHANGA TABLE
-- ====================
ALTER TABLE panchanga 
    ADD COLUMN IF NOT EXISTS tithi_kannada VARCHAR(50),
    ADD COLUMN IF NOT EXISTS nakshatra_kannada VARCHAR(50),
    ADD COLUMN IF NOT EXISTS yoga_kannada VARCHAR(50),
    ADD COLUMN IF NOT EXISTS karana_kannada VARCHAR(50),
    ADD COLUMN IF NOT EXISTS festival_name_kannada VARCHAR(255),
    ADD COLUMN IF NOT EXISTS festival_description_kannada TEXT;

-- ====================
-- ADD CONTACT INFO TABLE
-- ====================
CREATE TABLE IF NOT EXISTS contact_info (
    id BIGSERIAL PRIMARY KEY,
    info_type VARCHAR(50) NOT NULL, -- 'phone', 'email', 'address', 'website'
    label VARCHAR(100) NOT NULL,
    value VARCHAR(500) NOT NULL,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Insert default contact info
INSERT INTO contact_info (info_type, label, value, display_order) VALUES
('phone', 'Main Office', '+91-8384-256078', 1),
('phone', 'Reception', '+91-8384-256079', 2),
('email', 'General Inquiries', 'info@sodevadirajamutt.org', 3),
('email', 'Donations', 'donations@sodevadirajamutt.org', 4),
('website', 'Official Website', 'https://sodevadirajamutt.org', 5);

-- ====================
-- FCM TOKENS TABLE (for push notifications)
-- ====================
CREATE TABLE IF NOT EXISTS fcm_tokens (
    id BIGSERIAL PRIMARY KEY,
    user_uid VARCHAR(128) NOT NULL,
    token VARCHAR(500) NOT NULL,
    device_type VARCHAR(20), -- 'android', 'ios', 'web'
    device_id VARCHAR(255),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    CONSTRAINT unique_user_device UNIQUE (user_uid, device_id)
);

CREATE INDEX idx_fcm_user ON fcm_tokens(user_uid);
CREATE INDEX idx_fcm_active ON fcm_tokens(is_active);

-- ====================
-- APP SETTINGS TABLE
-- ====================
CREATE TABLE IF NOT EXISTS app_settings (
    id BIGSERIAL PRIMARY KEY,
    setting_key VARCHAR(100) NOT NULL UNIQUE,
    setting_value TEXT NOT NULL,
    description VARCHAR(255),
    updated_by VARCHAR(128),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

-- Insert default settings
INSERT INTO app_settings (setting_key, setting_value, description) VALUES
('maintenance_mode', 'false', 'Enable/disable maintenance mode'),
('min_app_version_android', '1.0.0', 'Minimum supported Android app version'),
('min_app_version_ios', '1.0.0', 'Minimum supported iOS app version'),
('booking_advance_days', '30', 'Maximum days in advance for bookings'),
('quiz_enabled', 'true', 'Enable/disable quiz feature'),
('donation_enabled', 'true', 'Enable/disable donation feature');
