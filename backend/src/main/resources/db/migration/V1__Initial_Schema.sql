-- Create admin_users table
CREATE TABLE admin_users (
    id BIGSERIAL PRIMARY KEY,
    firebase_uid VARCHAR(128) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    name VARCHAR(100),
    role VARCHAR(20) NOT NULL,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    CONSTRAINT chk_role CHECK (role IN ('SUPER_ADMIN', 'ADMIN', 'MODERATOR'))
);

CREATE INDEX idx_firebase_uid ON admin_users(firebase_uid);
CREATE INDEX idx_email ON admin_users(email);

-- Insert default super admin
INSERT INTO admin_users (firebase_uid, email, name, role, is_active, created_at, updated_at) 
VALUES ('INITIAL_SETUP', 'samanthabburr3333@gmail.com', 'System Admin', 'SUPER_ADMIN', TRUE, NOW(), NOW());

-- Create artifacts table
CREATE TABLE artifacts (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(50) NOT NULL,
    image_url VARCHAR(500),
    audio_url VARCHAR(500),
    video_url VARCHAR(500),
    language VARCHAR(10),
    tags TEXT,
    view_count BIGINT NOT NULL DEFAULT 0,
    download_count BIGINT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    created_by VARCHAR(128),
    search_vector tsvector
);

CREATE INDEX idx_artifact_category ON artifacts(category);
CREATE INDEX idx_artifact_active ON artifacts(is_active);
CREATE INDEX idx_artifact_search ON artifacts USING GIN(search_vector);

-- Create trigger to auto-update search_vector for artifacts
CREATE OR REPLACE FUNCTION artifacts_search_trigger() RETURNS trigger AS $$
BEGIN
    NEW.search_vector :=
        setweight(to_tsvector('english', COALESCE(NEW.title, '')), 'A') ||
        setweight(to_tsvector('english', COALESCE(NEW.description, '')), 'B') ||
        setweight(to_tsvector('english', COALESCE(NEW.tags, '')), 'C');
    RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER tsvector_update_artifacts BEFORE INSERT OR UPDATE
ON artifacts FOR EACH ROW EXECUTE FUNCTION artifacts_search_trigger();

-- Create panchanga table
CREATE TABLE panchanga (
    id BIGSERIAL PRIMARY KEY,
    panchanga_date DATE NOT NULL UNIQUE,
    tithi VARCHAR(50),
    nakshatra VARCHAR(50),
    yoga VARCHAR(50),
    karana VARCHAR(50),
    sunrise TIME,
    sunset TIME,
    moonrise TIME,
    moonset TIME,
    rahu_kala_start TIME,
    rahu_kala_end TIME,
    festival_name VARCHAR(255),
    festival_description TEXT,
    is_auspicious_day BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP
);

CREATE INDEX idx_panchanga_date ON panchanga(panchanga_date);
CREATE INDEX idx_panchanga_month ON panchanga(panchanga_date);

-- Create stotras_content table
CREATE TABLE stotras_content (
    id BIGSERIAL PRIMARY KEY,
    stotra_name VARCHAR(255) NOT NULL,
    content_text TEXT,
    audio_url VARCHAR(500),
    language VARCHAR(10) NOT NULL,
    category VARCHAR(50) NOT NULL,
    author VARCHAR(100),
    deity VARCHAR(100),
    duration_seconds INTEGER,
    play_count BIGINT NOT NULL DEFAULT 0,
    download_count BIGINT NOT NULL DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    is_featured BOOLEAN DEFAULT FALSE,
    display_order INTEGER DEFAULT 0,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    created_by VARCHAR(128),
    search_vector tsvector
);

CREATE INDEX idx_stotra_category ON stotras_content(category);
CREATE INDEX idx_stotra_language ON stotras_content(language);
CREATE INDEX idx_stotra_active ON stotras_content(is_active);
CREATE INDEX idx_stotra_search ON stotras_content USING GIN(search_vector);

-- Create trigger to auto-update search_vector for stotras
CREATE OR REPLACE FUNCTION stotras_search_trigger() RETURNS trigger AS $$
BEGIN
    NEW.search_vector :=
        setweight(to_tsvector('english', COALESCE(NEW.stotra_name, '')), 'A') ||
        setweight(to_tsvector('english', COALESCE(NEW.content_text, '')), 'B') ||
        setweight(to_tsvector('english', COALESCE(NEW.deity, '')), 'C');
    RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER tsvector_update_stotras BEFORE INSERT OR UPDATE
ON stotras_content FOR EACH ROW EXECUTE FUNCTION stotras_search_trigger();

-- Create app_sections table
CREATE TABLE app_sections (
    id BIGSERIAL PRIMARY KEY,
    section_name VARCHAR(50) NOT NULL UNIQUE,
    is_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    description VARCHAR(200),
    updated_by VARCHAR(128),
    updated_at TIMESTAMP
);

CREATE INDEX idx_section_name ON app_sections(section_name);

-- Insert default sections
INSERT INTO app_sections (section_name, is_enabled, description, updated_at) VALUES
('gallery', TRUE, 'Photo gallery', NOW()),
('artifacts', TRUE, 'Historical artifacts', NOW()),
('panchanga', TRUE, 'Daily panchanga', NOW()),
('stotras', TRUE, 'Stotras and prayers', NOW()),
('sevas', TRUE, 'Seva booking', NOW()),
('room_booking', TRUE, 'Room booking', NOW()),
('announcements', TRUE, 'News and announcements', NOW()),
('quiz', TRUE, 'Knowledge quiz', NOW()),
('directory', TRUE, 'Branch directory', NOW()),
('parampara', TRUE, 'Parampara history', NOW());

-- Create announcements table
CREATE TABLE announcements (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT NOT NULL,
    image_url VARCHAR(500),
    priority VARCHAR(20) NOT NULL DEFAULT 'NORMAL',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    published_at TIMESTAMP,
    expires_at TIMESTAMP,
    view_count BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    created_by VARCHAR(128),
    search_vector tsvector,
    CONSTRAINT chk_priority CHECK (priority IN ('LOW', 'NORMAL', 'HIGH', 'URGENT'))
);

CREATE INDEX idx_announcement_active ON announcements(is_active);
CREATE INDEX idx_announcement_published ON announcements(published_at);
CREATE INDEX idx_announcement_expires ON announcements(expires_at);

-- Create trigger for announcements search
CREATE OR REPLACE FUNCTION announcements_search_trigger() RETURNS trigger AS $$
BEGIN
    NEW.search_vector :=
        setweight(to_tsvector('english', COALESCE(NEW.title, '')), 'A') ||
        setweight(to_tsvector('english', COALESCE(NEW.content, '')), 'B');
    RETURN NEW;
END
$$ LANGUAGE plpgsql;

CREATE TRIGGER tsvector_update_announcements BEFORE INSERT OR UPDATE
ON announcements FOR EACH ROW EXECUTE FUNCTION announcements_search_trigger();

-- Create payments table
CREATE TABLE payments (
    id BIGSERIAL PRIMARY KEY,
    razorpay_order_id VARCHAR(100) NOT NULL UNIQUE,
    razorpay_payment_id VARCHAR(100),
    razorpay_signature VARCHAR(500),
    user_uid VARCHAR(128) NOT NULL,
    user_email VARCHAR(255),
    amount DECIMAL(10, 2) NOT NULL,
    currency VARCHAR(3) NOT NULL DEFAULT 'INR',
    status VARCHAR(20) NOT NULL DEFAULT 'CREATED',
    payment_method VARCHAR(50),
    purpose VARCHAR(50) NOT NULL,
    reference_id VARCHAR(100),
    receipt VARCHAR(100),
    notes TEXT,
    error_code VARCHAR(50),
    error_description TEXT,
    created_at TIMESTAMP NOT NULL,
    updated_at TIMESTAMP,
    paid_at TIMESTAMP,
    CONSTRAINT chk_status CHECK (status IN ('CREATED', 'AUTHORIZED', 'CAPTURED', 'REFUNDED', 'FAILED'))
);

CREATE INDEX idx_payment_order_id ON payments(razorpay_order_id);
CREATE INDEX idx_payment_id ON payments(razorpay_payment_id);
CREATE INDEX idx_payment_user ON payments(user_uid);
CREATE INDEX idx_payment_status ON payments(status);

-- Create notifications table
CREATE TABLE notifications (
    id BIGSERIAL PRIMARY KEY,
    user_uid VARCHAR(128),
    title VARCHAR(255) NOT NULL,
    body TEXT NOT NULL,
    notification_type VARCHAR(50) NOT NULL,
    reference_id VARCHAR(100),
    image_url VARCHAR(500),
    data TEXT,
    status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    fcm_message_id VARCHAR(255),
    error_message TEXT,
    scheduled_at TIMESTAMP,
    sent_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL,
    created_by VARCHAR(128),
    CONSTRAINT chk_notification_status CHECK (status IN ('PENDING', 'SENT', 'FAILED'))
);

CREATE INDEX idx_notification_user ON notifications(user_uid);
CREATE INDEX idx_notification_type ON notifications(notification_type);
CREATE INDEX idx_notification_sent ON notifications(sent_at);
