-- V4: Quiz, Donations, and Contact tables
-- Migration for Sode Matha App

-- ====================
-- QUIZZES TABLE
-- ====================
CREATE TABLE quizzes (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    title_kannada VARCHAR(255),
    description TEXT,
    description_kannada TEXT,
    category VARCHAR(50),
    difficulty VARCHAR(20) DEFAULT 'MEDIUM',
    time_limit INTEGER DEFAULT 30, -- minutes
    start_date DATE,
    end_date DATE,
    image_url VARCHAR(500),
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    CONSTRAINT chk_quiz_difficulty CHECK (difficulty IN ('EASY', 'MEDIUM', 'HARD'))
);

CREATE INDEX idx_quiz_active ON quizzes(is_active);
CREATE INDEX idx_quiz_dates ON quizzes(start_date, end_date);
CREATE INDEX idx_quiz_category ON quizzes(category);

-- ====================
-- QUIZ QUESTIONS TABLE
-- ====================
CREATE TABLE quiz_questions (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    question TEXT NOT NULL,
    question_kannada TEXT,
    options TEXT NOT NULL, -- JSON array
    options_kannada TEXT, -- JSON array
    correct_option_index INTEGER NOT NULL,
    explanation TEXT,
    explanation_kannada TEXT,
    points INTEGER DEFAULT 10,
    question_order INTEGER DEFAULT 0,
    image_url VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_question_quiz ON quiz_questions(quiz_id);
CREATE INDEX idx_question_order ON quiz_questions(question_order);

-- ====================
-- QUIZ RESULTS TABLE
-- ====================
CREATE TABLE quiz_results (
    id BIGSERIAL PRIMARY KEY,
    quiz_id BIGINT NOT NULL REFERENCES quizzes(id) ON DELETE CASCADE,
    user_uid VARCHAR(128) NOT NULL,
    score INTEGER NOT NULL DEFAULT 0,
    total_questions INTEGER NOT NULL,
    correct_answers INTEGER NOT NULL DEFAULT 0,
    time_taken_seconds INTEGER,
    submitted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT unique_quiz_user UNIQUE (quiz_id, user_uid)
);

CREATE INDEX idx_result_quiz ON quiz_results(quiz_id);
CREATE INDEX idx_result_user ON quiz_results(user_uid);
CREATE INDEX idx_result_score ON quiz_results(score DESC);
CREATE INDEX idx_result_leaderboard ON quiz_results(quiz_id, score DESC, time_taken_seconds ASC);

-- ====================
-- DONATION CATEGORIES TABLE
-- ====================
CREATE TABLE donation_categories (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    name_kannada VARCHAR(255),
    description TEXT,
    description_kannada TEXT,
    min_amount DECIMAL(10, 2) DEFAULT 0,
    suggested_amounts TEXT, -- JSON array like [100, 500, 1000, 5000]
    image_url VARCHAR(500),
    display_order INTEGER DEFAULT 0,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP
);

CREATE INDEX idx_donation_cat_active ON donation_categories(is_active);
CREATE INDEX idx_donation_cat_order ON donation_categories(display_order);

-- ====================
-- DONATIONS TABLE
-- ====================
CREATE TABLE donations (
    id BIGSERIAL PRIMARY KEY,
    user_uid VARCHAR(128),
    category_id BIGINT REFERENCES donation_categories(id),
    amount DECIMAL(10, 2) NOT NULL,
    donor_name VARCHAR(100) NOT NULL,
    donor_email VARCHAR(255),
    donor_phone VARCHAR(20),
    pan_number VARCHAR(20),
    is_anonymous BOOLEAN NOT NULL DEFAULT FALSE,
    message TEXT,
    payment_status VARCHAR(20) NOT NULL DEFAULT 'PENDING',
    razorpay_order_id VARCHAR(100),
    razorpay_payment_id VARCHAR(100),
    razorpay_signature VARCHAR(500),
    receipt_number VARCHAR(50),
    completed_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    CONSTRAINT chk_donation_status CHECK (payment_status IN ('PENDING', 'COMPLETED', 'FAILED', 'REFUNDED'))
);

CREATE INDEX idx_donation_user ON donations(user_uid);
CREATE INDEX idx_donation_category ON donations(category_id);
CREATE INDEX idx_donation_status ON donations(payment_status);
CREATE INDEX idx_donation_receipt ON donations(receipt_number);
CREATE INDEX idx_donation_date ON donations(created_at);

-- ====================
-- CONTACT MESSAGES TABLE
-- ====================
CREATE TABLE contact_messages (
    id BIGSERIAL PRIMARY KEY,
    user_uid VARCHAR(128),
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(20),
    subject VARCHAR(255),
    message TEXT NOT NULL,
    category VARCHAR(50),
    status VARCHAR(20) NOT NULL DEFAULT 'NEW',
    admin_notes TEXT,
    responded_by VARCHAR(128),
    responded_at TIMESTAMP,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP,
    CONSTRAINT chk_message_status CHECK (status IN ('NEW', 'IN_PROGRESS', 'RESOLVED', 'CLOSED'))
);

CREATE INDEX idx_contact_user ON contact_messages(user_uid);
CREATE INDEX idx_contact_email ON contact_messages(email);
CREATE INDEX idx_contact_status ON contact_messages(status);
CREATE INDEX idx_contact_date ON contact_messages(created_at);

-- Insert default donation categories
INSERT INTO donation_categories (name, name_kannada, description, min_amount, suggested_amounts, display_order) VALUES
('Anna Daana', 'ಅನ್ನದಾನ', 'Contribute to the daily food service at the Matha', 100.00, '[100, 500, 1000, 2000, 5000]', 1),
('Temple Maintenance', 'ದೇವಾಲಯ ನಿರ್ವಹಣೆ', 'Support maintenance of temple and facilities', 500.00, '[500, 1000, 2500, 5000, 10000]', 2),
('Education Fund', 'ಶಿಕ್ಷಣ ನಿಧಿ', 'Support Vedic and traditional education programs', 1000.00, '[1000, 2500, 5000, 10000, 25000]', 3),
('General Donation', 'ಸಾಮಾನ್ಯ ದಾನ', 'General contribution to Matha activities', 0, '[100, 500, 1000, 5000, 10000]', 4);

-- Insert sample quiz
INSERT INTO quizzes (title, title_kannada, description, category, difficulty, time_limit, is_active) VALUES
('Vadiraja Stotra Quiz', 'ವಾದಿರಾಜ ಸ್ತೋತ್ರ ಕ್ವಿಜ್', 
 'Test your knowledge about the great saint Sri Vadiraja Tirtha', 
 'PARAMPARA', 'EASY', 15, TRUE);
