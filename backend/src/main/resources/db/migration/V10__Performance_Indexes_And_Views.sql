-- V10__Performance_Indexes_And_Views.sql
-- Add performance indexes, materialized views, and database optimizations

-- ==========================================
-- COMPOSITE INDEXES FOR COMMON QUERIES
-- ==========================================

-- User lookup with active filter
CREATE INDEX IF NOT EXISTS idx_user_active_lookup 
ON user_profiles(uid, email) WHERE is_active = TRUE;

-- Donations by user and date range
CREATE INDEX IF NOT EXISTS idx_donations_user_date 
ON donations(user_uid, created_at DESC) WHERE payment_status IN ('COMPLETED', 'PAID');

-- Room availability check
CREATE INDEX IF NOT EXISTS idx_room_availability 
ON room_bookings(room_id, check_in_date, check_out_date, status) 
WHERE status NOT IN ('CANCELLED', 'NO_SHOW');

-- Seva availability by date
CREATE INDEX IF NOT EXISTS idx_seva_availability 
ON seva_bookings(seva_id, seva_date, status) 
WHERE status NOT IN ('CANCELLED');

-- Active announcements by date
CREATE INDEX IF NOT EXISTS idx_announcements_active_date 
ON announcements(published_at DESC, expires_at) 
WHERE is_active = TRUE;

-- Gallery photos by album
CREATE INDEX IF NOT EXISTS idx_gallery_album_order 
ON gallery_photos(album_id, display_order) 
WHERE is_active = TRUE;

-- Stotras by category and language
CREATE INDEX IF NOT EXISTS idx_stotras_category_lang 
ON stotras_content(category, language, display_order) 
WHERE is_active = TRUE;

-- Payment status lookup
CREATE INDEX IF NOT EXISTS idx_payment_status_date 
ON payments(status, created_at DESC);

-- Notifications for user
CREATE INDEX IF NOT EXISTS idx_notifications_user_date 
ON notifications(user_uid, created_at DESC) 
WHERE status = 'SENT';

-- Quiz results leaderboard
CREATE INDEX IF NOT EXISTS idx_quiz_leaderboard 
ON quiz_results(quiz_id, score DESC, time_taken_seconds ASC);

-- ==========================================
-- COVERING INDEXES (Include frequently accessed columns)
-- ==========================================

-- Seva list with essential info
CREATE INDEX IF NOT EXISTS idx_sevas_list 
ON sevas(display_order, category) 
INCLUDE (name, name_kannada, price, is_active) 
WHERE is_active = TRUE;

-- Room list with pricing
CREATE INDEX IF NOT EXISTS idx_rooms_list 
ON rooms(display_order, room_type) 
INCLUDE (name, price_per_night, capacity, is_available) 
WHERE is_available = TRUE;

-- Donation categories list
CREATE INDEX IF NOT EXISTS idx_donation_cats_list 
ON donation_categories(display_order) 
INCLUDE (name, name_kannada, min_amount, is_active) 
WHERE is_active = TRUE;

-- ==========================================
-- MATERIALIZED VIEWS FOR ANALYTICS
-- ==========================================

-- Daily donation summary
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_daily_donation_summary AS
SELECT 
    DATE(created_at) as donation_date,
    COUNT(*) as total_donations,
    SUM(amount) as total_amount,
    AVG(amount) as avg_amount,
    COUNT(DISTINCT user_uid) as unique_donors,
    COUNT(*) FILTER (WHERE is_anonymous = TRUE) as anonymous_donations
FROM donations
WHERE payment_status IN ('COMPLETED', 'PAID')
GROUP BY DATE(created_at)
ORDER BY donation_date DESC;

CREATE UNIQUE INDEX IF NOT EXISTS idx_mv_daily_donation ON mv_daily_donation_summary(donation_date);

-- Monthly booking summary
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_monthly_booking_summary AS
SELECT 
    date_trunc('month', created_at) as month,
    'ROOM' as booking_type,
    COUNT(*) as total_bookings,
    SUM(total_amount) as total_revenue,
    COUNT(*) FILTER (WHERE status = 'CONFIRMED' OR status = 'CHECKED_OUT') as completed_count,
    COUNT(*) FILTER (WHERE status = 'CANCELLED') as cancelled_count
FROM room_bookings
GROUP BY date_trunc('month', created_at)
UNION ALL
SELECT 
    date_trunc('month', created_at) as month,
    'SEVA' as booking_type,
    COUNT(*) as total_bookings,
    SUM(total_amount) as total_revenue,
    COUNT(*) FILTER (WHERE status = 'COMPLETED') as completed_count,
    COUNT(*) FILTER (WHERE status = 'CANCELLED') as cancelled_count
FROM seva_bookings
GROUP BY date_trunc('month', created_at)
ORDER BY month DESC, booking_type;

CREATE INDEX IF NOT EXISTS idx_mv_monthly_booking ON mv_monthly_booking_summary(month, booking_type);

-- Quiz participation stats
CREATE MATERIALIZED VIEW IF NOT EXISTS mv_quiz_stats AS
SELECT 
    q.id as quiz_id,
    q.title,
    COUNT(qr.id) as total_participants,
    AVG(qr.score) as avg_score,
    MAX(qr.score) as high_score,
    AVG(qr.time_taken_seconds) as avg_time_seconds,
    COUNT(DISTINCT qr.user_uid) as unique_participants
FROM quizzes q
LEFT JOIN quiz_results qr ON q.id = qr.quiz_id
GROUP BY q.id, q.title;

CREATE UNIQUE INDEX IF NOT EXISTS idx_mv_quiz_stats ON mv_quiz_stats(quiz_id);

-- Function to refresh materialized views
CREATE OR REPLACE FUNCTION refresh_analytics_views() RETURNS void AS $$
BEGIN
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_daily_donation_summary;
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_monthly_booking_summary;
    REFRESH MATERIALIZED VIEW CONCURRENTLY mv_quiz_stats;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION refresh_analytics_views IS 
'Refreshes all analytics materialized views. Call periodically via cron.';

-- ==========================================
-- USEFUL VIEWS FOR COMMON QUERIES
-- ==========================================

-- Active user profiles with recent activity
CREATE OR REPLACE VIEW v_active_users AS
SELECT 
    up.id,
    up.uid,
    up.email,
    up.display_name,
    up.phone_number,
    up.city,
    up.state,
    up.language,
    up.last_login_at,
    up.created_at,
    (SELECT COUNT(*) FROM donations d WHERE d.user_uid = up.uid AND d.payment_status IN ('COMPLETED', 'PAID')) as donation_count,
    (SELECT COUNT(*) FROM seva_bookings sb WHERE sb.user_uid = up.uid AND sb.status != 'CANCELLED') as seva_booking_count,
    (SELECT COUNT(*) FROM room_bookings rb WHERE rb.user_uid = up.uid AND rb.status != 'CANCELLED') as room_booking_count
FROM user_profiles up
WHERE up.is_active = TRUE;

-- Today's panchanga
CREATE OR REPLACE VIEW v_todays_panchanga AS
SELECT * FROM panchanga 
WHERE panchanga_date = CURRENT_DATE;

-- Upcoming bookings (next 7 days)
CREATE OR REPLACE VIEW v_upcoming_room_bookings AS
SELECT 
    rb.id,
    rb.booking_id,
    rb.user_uid,
    rb.user_name,
    rb.user_email,
    rb.user_phone,
    rb.room_id,
    rb.check_in_date,
    rb.check_out_date,
    rb.number_of_rooms,
    rb.number_of_guests,
    rb.number_of_nights,
    rb.total_amount,
    rb.payment_status,
    rb.status,
    rb.created_at,
    r.name as room_name,
    r.room_type as room_type_name
FROM room_bookings rb
JOIN rooms r ON rb.room_id = r.id
WHERE rb.check_in_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '7 days'
AND rb.status NOT IN ('CANCELLED', 'NO_SHOW')
ORDER BY rb.check_in_date;

CREATE OR REPLACE VIEW v_upcoming_seva_bookings AS
SELECT 
    sb.*,
    s.name as full_seva_name,
    s.name_kannada
FROM seva_bookings sb
JOIN sevas s ON sb.seva_id = s.id
WHERE sb.seva_date BETWEEN CURRENT_DATE AND CURRENT_DATE + INTERVAL '7 days'
AND sb.status NOT IN ('CANCELLED')
ORDER BY sb.seva_date;

-- Pending payments view
CREATE OR REPLACE VIEW v_pending_payments AS
SELECT 
    p.*,
    CASE p.purpose
        WHEN 'SEVA_BOOKING' THEN sb.booking_id
        WHEN 'ROOM_BOOKING' THEN rb.booking_id
        WHEN 'DONATION' THEN d.receipt_number
    END as booking_reference
FROM payments p
LEFT JOIN seva_bookings sb ON p.reference_id = sb.booking_id AND p.purpose = 'SEVA_BOOKING'
LEFT JOIN room_bookings rb ON p.reference_id = rb.booking_id AND p.purpose = 'ROOM_BOOKING'
LEFT JOIN donations d ON p.reference_id = d.id::TEXT AND p.purpose = 'DONATION'
WHERE p.status IN ('CREATED', 'AUTHORIZED')
AND p.created_at > NOW() - INTERVAL '24 hours';

-- ==========================================
-- DATABASE MAINTENANCE FUNCTIONS
-- ==========================================

-- Analyze tables for query optimization
CREATE OR REPLACE FUNCTION analyze_all_tables() RETURNS void AS $$
DECLARE
    t RECORD;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    LOOP
        EXECUTE 'ANALYZE ' || t.table_name;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION analyze_all_tables IS 
'Analyzes all tables to update statistics for query planner. Run weekly.';

-- Vacuum tables
CREATE OR REPLACE FUNCTION vacuum_all_tables() RETURNS void AS $$
DECLARE
    t RECORD;
BEGIN
    FOR t IN 
        SELECT table_name 
        FROM information_schema.tables 
        WHERE table_schema = 'public' AND table_type = 'BASE TABLE'
    LOOP
        EXECUTE 'VACUUM ANALYZE ' || t.table_name;
    END LOOP;
END;
$$ LANGUAGE plpgsql;

COMMENT ON FUNCTION vacuum_all_tables IS 
'Vacuums and analyzes all tables. Run during low-traffic periods.';

-- ==========================================
-- UPDATE STATISTICS
-- ==========================================

-- Run analyze on all tables after migration
DO $$
BEGIN
    PERFORM analyze_all_tables();
END $$;

