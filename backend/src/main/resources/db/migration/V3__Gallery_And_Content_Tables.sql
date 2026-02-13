-- V3: Gallery, Gurus, Branches, and History tables
-- Migration for Sode Matha App

-- ====================
-- GALLERY ALBUMS TABLE
-- ====================
CREATE TABLE gallery_albums (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_kannada VARCHAR(255),
    description TEXT,
    cover_image_url VARCHAR(500),
    photo_count INTEGER NOT NULL DEFAULT 0,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_album_active ON gallery_albums(is_active);
CREATE INDEX idx_album_order ON gallery_albums(display_order);

-- ====================
-- GALLERY PHOTOS TABLE
-- ====================
CREATE TABLE gallery_photos (
    id BIGSERIAL PRIMARY KEY,
    album_id BIGINT NOT NULL REFERENCES gallery_albums(id) ON DELETE CASCADE,
    image_url VARCHAR(500) NOT NULL,
    thumbnail_url VARCHAR(500),
    caption TEXT,
    caption_kannada TEXT,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_photo_album ON gallery_photos(album_id);
CREATE INDEX idx_photo_active ON gallery_photos(is_active);

-- ====================
-- GURUS TABLE (Parampare)
-- ====================
CREATE TABLE gurus (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_kannada VARCHAR(255),
    name_sanskrit VARCHAR(255),
    title VARCHAR(100),
    title_kannada VARCHAR(100),
    description TEXT,
    description_kannada TEXT,
    image_url VARCHAR(500),
    period_from VARCHAR(50),
    period_to VARCHAR(50),
    birth_date VARCHAR(50),
    samadhi_date VARCHAR(50),
    is_current BOOLEAN NOT NULL DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_guru_current ON gurus(is_current);
CREATE INDEX idx_guru_active ON gurus(is_active);
CREATE INDEX idx_guru_order ON gurus(display_order);

-- ====================
-- BRANCHES TABLE
-- ====================
CREATE TABLE branches (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_kannada VARCHAR(255),
    address TEXT NOT NULL,
    address_kannada TEXT,
    city VARCHAR(100),
    state VARCHAR(100),
    pincode VARCHAR(10),
    contact_phone VARCHAR(20),
    contact_email VARCHAR(255),
    latitude DECIMAL(10, 8),
    longitude DECIMAL(11, 8),
    timings TEXT,
    timings_kannada TEXT,
    image_url VARCHAR(500),
    description TEXT,
    is_main BOOLEAN NOT NULL DEFAULT FALSE,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_branch_main ON branches(is_main);
CREATE INDEX idx_branch_active ON branches(is_active);
CREATE INDEX idx_branch_location ON branches(latitude, longitude);
CREATE INDEX idx_branch_city ON branches(city);

-- ====================
-- HISTORY TABLE
-- ====================
CREATE TABLE history (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    title_kannada VARCHAR(255),
    content TEXT NOT NULL,
    content_kannada TEXT,
    category VARCHAR(50),
    image_url VARCHAR(500),
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_history_category ON history(category);
CREATE INDEX idx_history_active ON history(is_active);
CREATE INDEX idx_history_order ON history(display_order);

-- Insert main branch
INSERT INTO branches (name, name_kannada, address, city, state, pincode, contact_phone, is_main, is_active) VALUES
('Sode Vadiraja Matha', 'ಸೋದೆ ವಾದಿರಾಜ ಮಠ', 
 'Sode Vadiraja Matha, Sonde Village, Sirsi Taluk',
 'Sirsi', 'Karnataka', '581402', '+91-8384-256078', TRUE, TRUE);

-- Insert sample history
INSERT INTO history (title, title_kannada, content, category, display_order) VALUES
('About Sode Matha', 'ಸೋದೆ ಮಠದ ಬಗ್ಗೆ', 
 'Sode Vadiraja Matha is one of the prominent Mathas in the Madhwa tradition...', 
 'ABOUT', 1),
('Sri Vadiraja Tirtha', 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥ', 
 'Sri Vadiraja Tirtha (1480-1600 CE) was a renowned saint-philosopher...', 
 'FOUNDER', 2);
