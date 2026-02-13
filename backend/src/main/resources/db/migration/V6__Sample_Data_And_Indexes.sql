-- V6: Sample data and final indexes
-- Migration for Sode Matha App

-- ====================
-- INSERT SAMPLE SEVAS
-- ====================
INSERT INTO sevas (name, name_kannada, description, category, price, duration, max_bookings_per_day, display_order) VALUES
('Abhisheka', 'ಅಭಿಷೇಕ', 'Sacred bathing ritual of the deity', 'DAILY', 500.00, '30 minutes', 20, 1),
('Archana', 'ಅರ್ಚನೆ', 'Personal prayer service with name recitation', 'DAILY', 100.00, '15 minutes', 50, 2),
('Sahasra Nama Archana', 'ಸಹಸ್ರನಾಮ ಅರ್ಚನೆ', 'Recitation of thousand names of the Lord', 'DAILY', 250.00, '45 minutes', 30, 3),
('Santarpana', 'ಸಂತರ್ಪಣ', 'Brahmin feeding in your name', 'SPECIAL', 2000.00, 'Full day', 10, 4),
('Vahana Seva', 'ವಾಹನ ಸೇವೆ', 'Special procession service', 'SPECIAL', 5000.00, '1 hour', 5, 5),
('Pallaki Utsava', 'ಪಲ್ಲಕಿ ಉತ್ಸವ', 'Palanquin procession for special occasions', 'FESTIVAL', 10000.00, '2 hours', 2, 6),
('Tulasi Pooja', 'ತುಳಸಿ ಪೂಜೆ', 'Sacred Tulasi plant worship', 'DAILY', 150.00, '20 minutes', 40, 7),
('Panchamruta Abhisheka', 'ಪಂಚಾಮೃತ ಅಭಿಷೇಕ', 'Five nectar bathing ritual', 'SPECIAL', 1500.00, '45 minutes', 15, 8);

-- ====================
-- INSERT SAMPLE GALLERY ALBUMS
-- ====================
INSERT INTO gallery_albums (name, name_kannada, description, display_order) VALUES
('Main Temple', 'ಮುಖ್ಯ ದೇವಸ್ಥಾನ', 'Photos of the main temple and surroundings', 1),
('Festivals', 'ಉತ್ಸವಗಳು', 'Festival celebrations at the Matha', 2),
('Peetadhipathi', 'ಪೀಠಾಧಿಪತಿ', 'Photos of the current and past Peetadhipathis', 3),
('Events', 'ಕಾರ್ಯಕ್ರಮಗಳು', 'Special events and programs', 4),
('Architecture', 'ವಾಸ್ತುಶಿಲ್ಪ', 'Architectural beauty of the Matha', 5);

-- ====================
-- INSERT SAMPLE GURUS (PARAMPARE)
-- ====================
INSERT INTO gurus (name, name_kannada, title, title_kannada, description, period_from, period_to, display_order, is_current) VALUES
('Sri Vadiraja Tirtha', 'ಶ್ರೀ ವಾದಿರಾಜ ತೀರ್ಥ', 
 'Founder', 'ಸ್ಥಾಪಕರು',
 'Sri Vadiraja Tirtha (1480-1600 CE) was the first pontiff and founder of Sode Matha. He was a prolific writer, poet, and philosopher.',
 '1480', '1600', 1, FALSE),
('Sri Vishwavallabha Tirtha', 'ಶ್ರೀ ವಿಶ್ವವಲ್ಲಭ ತೀರ್ಥ',
 'Second Pontiff', 'ದ್ವಿತೀಯ ಪೀಠಾಧಿಪತಿ',
 'Continued the legacy of Sri Vadiraja Tirtha with great devotion.',
 '1600', '1650', 2, FALSE),
('Sri Vishwesha Tirtha', 'ಶ್ರೀ ವಿಶ್ವೇಶ ತೀರ್ಥ',
 'Present Peetadhipathi', 'ಪ್ರಸ್ತುತ ಪೀಠಾಧಿಪತಿ',
 'The current spiritual head guiding devotees on the path of dharma.',
 '2000', NULL, 10, TRUE);

-- ====================
-- ADD FULL-TEXT SEARCH FOR NEW TABLES
-- ====================

-- Gallery albums search
ALTER TABLE gallery_albums ADD COLUMN IF NOT EXISTS search_vector tsvector;

CREATE OR REPLACE FUNCTION gallery_albums_search_trigger() RETURNS trigger AS $$
BEGIN
    NEW.search_vector :=
        setweight(to_tsvector('english', COALESCE(NEW.name, '')), 'A') ||
        setweight(to_tsvector('english', COALESCE(NEW.description, '')), 'B');
    RETURN NEW;
END
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tsvector_update_gallery_albums ON gallery_albums;
CREATE TRIGGER tsvector_update_gallery_albums BEFORE INSERT OR UPDATE
ON gallery_albums FOR EACH ROW EXECUTE FUNCTION gallery_albums_search_trigger();

CREATE INDEX IF NOT EXISTS idx_album_search ON gallery_albums USING GIN(search_vector);

-- Sevas search
ALTER TABLE sevas ADD COLUMN IF NOT EXISTS search_vector tsvector;

CREATE OR REPLACE FUNCTION sevas_search_trigger() RETURNS trigger AS $$
BEGIN
    NEW.search_vector :=
        setweight(to_tsvector('english', COALESCE(NEW.name, '')), 'A') ||
        setweight(to_tsvector('english', COALESCE(NEW.description, '')), 'B');
    RETURN NEW;
END
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tsvector_update_sevas ON sevas;
CREATE TRIGGER tsvector_update_sevas BEFORE INSERT OR UPDATE
ON sevas FOR EACH ROW EXECUTE FUNCTION sevas_search_trigger();

CREATE INDEX IF NOT EXISTS idx_seva_search ON sevas USING GIN(search_vector);

-- Branches search
ALTER TABLE branches ADD COLUMN IF NOT EXISTS search_vector tsvector;

CREATE OR REPLACE FUNCTION branches_search_trigger() RETURNS trigger AS $$
BEGIN
    NEW.search_vector :=
        setweight(to_tsvector('english', COALESCE(NEW.name, '')), 'A') ||
        setweight(to_tsvector('english', COALESCE(NEW.city, '')), 'B') ||
        setweight(to_tsvector('english', COALESCE(NEW.address, '')), 'C');
    RETURN NEW;
END
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS tsvector_update_branches ON branches;
CREATE TRIGGER tsvector_update_branches BEFORE INSERT OR UPDATE
ON branches FOR EACH ROW EXECUTE FUNCTION branches_search_trigger();

CREATE INDEX IF NOT EXISTS idx_branch_search ON branches USING GIN(search_vector);

-- Update search vectors for existing data
UPDATE gallery_albums SET name = name;
UPDATE sevas SET name = name;
UPDATE branches SET name = name;

-- ====================
-- PERFORMANCE INDEXES
-- ====================

-- Composite indexes for common queries
CREATE INDEX IF NOT EXISTS idx_room_booking_lookup ON room_bookings(room_id, check_in_date, check_out_date, status);
CREATE INDEX IF NOT EXISTS idx_seva_booking_lookup ON seva_bookings(seva_id, seva_date, status);
CREATE INDEX IF NOT EXISTS idx_donation_lookup ON donations(payment_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quiz_result_lookup ON quiz_results(quiz_id, score DESC, time_taken_seconds);

-- Partial indexes for active records
CREATE INDEX IF NOT EXISTS idx_active_albums ON gallery_albums(display_order) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_active_sevas ON sevas(display_order) WHERE is_active = TRUE;
CREATE INDEX IF NOT EXISTS idx_active_rooms ON rooms(display_order) WHERE is_available = TRUE;
CREATE INDEX IF NOT EXISTS idx_active_gurus ON gurus(display_order) WHERE is_active = TRUE;
