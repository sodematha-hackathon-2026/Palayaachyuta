-- V2: User profiles, rooms, and booking tables
-- Migration for Sode Matha App

-- ====================
-- USER PROFILE TABLE
-- ====================
CREATE TABLE user_profiles (
    id BIGSERIAL PRIMARY KEY,
    user_uid VARCHAR(128) NOT NULL UNIQUE,
    email VARCHAR(255),
    phone VARCHAR(20),
    display_name VARCHAR(100),
    photo_url VARCHAR(500),
    gotra VARCHAR(100),
    nakshatra VARCHAR(100),
    date_of_birth DATE,
    address TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),
    preferred_language VARCHAR(10) DEFAULT 'en',
    fcm_token VARCHAR(500),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    last_login_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_user_profile_uid ON user_profiles(user_uid);
CREATE INDEX idx_user_profile_email ON user_profiles(email);
CREATE INDEX idx_user_profile_phone ON user_profiles(phone);

-- ====================
-- ROOMS TABLE
-- ====================
CREATE TABLE rooms (
    id BIGSERIAL PRIMARY KEY,
    room_type VARCHAR(30) NOT NULL,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    price_per_night DECIMAL(10, 2) NOT NULL,
    capacity INTEGER NOT NULL DEFAULT 2,
    total_rooms INTEGER NOT NULL DEFAULT 1,
    amenities TEXT, -- JSON array
    image_urls TEXT, -- JSON array
    display_order INTEGER DEFAULT 0,
    is_available BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    CONSTRAINT chk_room_type CHECK (room_type IN ('SINGLE', 'DOUBLE', 'DORMITORY', 'FAMILY', 'VIP'))
);

CREATE INDEX idx_room_type ON rooms(room_type);
CREATE INDEX idx_room_available ON rooms(is_available);

-- ====================
-- ROOM BOOKINGS TABLE
-- ====================
CREATE TABLE room_bookings (
    id BIGSERIAL PRIMARY KEY,
    room_id BIGINT NOT NULL REFERENCES rooms(id),
    user_uid VARCHAR(128) NOT NULL,
    booking_number VARCHAR(50) NOT NULL UNIQUE,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    guest_name VARCHAR(100) NOT NULL,
    guest_phone VARCHAR(20) NOT NULL,
    guest_email VARCHAR(255),
    guest_count INTEGER NOT NULL DEFAULT 1,
    special_requests TEXT,
    total_amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    payment_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    razorpay_order_id VARCHAR(100),
    razorpay_payment_id VARCHAR(100),
    cancelled_at TIMESTAMP,
    cancellation_reason TEXT,
    admin_notes TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    CONSTRAINT chk_booking_status CHECK (status IN ('PENDING', 'CONFIRMED', 'CHECKED_IN', 'CHECKED_OUT', 'CANCELLED', 'NO_SHOW')),
    CONSTRAINT chk_payment_status CHECK (payment_status IN ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED')),
    CONSTRAINT chk_dates CHECK (check_out_date > check_in_date)
);

CREATE INDEX idx_booking_user ON room_bookings(user_uid);
CREATE INDEX idx_booking_room ON room_bookings(room_id);
CREATE INDEX idx_booking_number ON room_bookings(booking_number);
CREATE INDEX idx_booking_dates ON room_bookings(check_in_date, check_out_date);
CREATE INDEX idx_booking_status ON room_bookings(status);

-- ====================
-- SEVAS TABLE
-- ====================
CREATE TABLE sevas (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_kannada VARCHAR(255),
    description TEXT,
    description_kannada TEXT,
    category VARCHAR(50),
    price DECIMAL(10, 2) NOT NULL,
    duration VARCHAR(50),
    image_url VARCHAR(500),
    max_bookings_per_day INTEGER,
    advance_booking_days INTEGER DEFAULT 30,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_seva_category ON sevas(category);
CREATE INDEX idx_seva_active ON sevas(is_active);

-- ====================
-- SEVA BOOKINGS TABLE
-- ====================
CREATE TABLE seva_bookings (
    id BIGSERIAL PRIMARY KEY,
    seva_id BIGINT NOT NULL REFERENCES sevas(id),
    user_uid VARCHAR(128) NOT NULL,
    booking_number VARCHAR(50) NOT NULL UNIQUE,
    seva_date DATE NOT NULL,
    devotee_name VARCHAR(100) NOT NULL,
    gotra VARCHAR(100),
    nakshatra VARCHAR(100),
    sankalpa TEXT,
    amount DECIMAL(10, 2) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    payment_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    razorpay_order_id VARCHAR(100),
    razorpay_payment_id VARCHAR(100),
    admin_notes TEXT,
    completed_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    CONSTRAINT chk_seva_booking_status CHECK (status IN ('PENDING', 'CONFIRMED', 'COMPLETED', 'CANCELLED')),
    CONSTRAINT chk_seva_payment_status CHECK (payment_status IN ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'))
);

CREATE INDEX idx_seva_booking_user ON seva_bookings(user_uid);
CREATE INDEX idx_seva_booking_seva ON seva_bookings(seva_id);
CREATE INDEX idx_seva_booking_date ON seva_bookings(seva_date);
CREATE INDEX idx_seva_booking_status ON seva_bookings(status);

-- Insert sample rooms
INSERT INTO rooms (room_type, name, description, price_per_night, capacity, total_rooms, amenities, is_available) VALUES
('SINGLE', 'Standard Single Room', 'Comfortable single occupancy room with basic amenities', 500.00, 1, 10, '["Fan", "Attached Bathroom", "Hot Water"]', TRUE),
('DOUBLE', 'Standard Double Room', 'Spacious double occupancy room', 800.00, 2, 15, '["Fan", "Attached Bathroom", "Hot Water", "TV"]', TRUE),
('FAMILY', 'Family Room', 'Large room suitable for families', 1200.00, 4, 8, '["AC", "Attached Bathroom", "Hot Water", "TV", "Refrigerator"]', TRUE),
('DORMITORY', 'Dormitory Bed', 'Shared dormitory accommodation', 200.00, 1, 50, '["Fan", "Common Bathroom"]', TRUE),
('VIP', 'VIP Suite', 'Premium suite with all amenities', 2500.00, 2, 4, '["AC", "Attached Bathroom", "Hot Water", "TV", "Refrigerator", "WiFi", "Room Service"]', TRUE);
