-- V9__Audit_And_History_Tables.sql
-- Add audit logging and history tracking tables
-- Good practice for tracking data changes in production

-- ==========================================
-- AUDIT LOG TABLE
-- Central table for tracking all entity changes
-- ==========================================
CREATE TABLE IF NOT EXISTS audit_logs (
    id BIGSERIAL PRIMARY KEY,
    entity_type VARCHAR(100) NOT NULL,      -- Table/entity name (e.g., 'donations', 'seva_bookings')
    entity_id BIGINT NOT NULL,              -- Primary key of the changed entity
    action VARCHAR(20) NOT NULL,            -- INSERT, UPDATE, DELETE
    old_values JSONB,                       -- Previous state (for UPDATE/DELETE)
    new_values JSONB,                       -- New state (for INSERT/UPDATE)
    changed_fields TEXT[],                  -- List of fields that changed
    user_uid VARCHAR(128),                  -- User who made the change
    user_ip VARCHAR(50),                    -- IP address
    user_agent TEXT,                        -- Browser/app user agent
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_audit_action CHECK (action IN ('INSERT', 'UPDATE', 'DELETE'))
);

CREATE INDEX idx_audit_entity ON audit_logs(entity_type, entity_id);
CREATE INDEX idx_audit_user ON audit_logs(user_uid);
CREATE INDEX idx_audit_action ON audit_logs(action);
CREATE INDEX idx_audit_created ON audit_logs(created_at DESC);

-- ==========================================
-- BOOKING HISTORY TABLE
-- Track status changes for room and seva bookings
-- ==========================================
CREATE TABLE IF NOT EXISTS booking_history (
    id BIGSERIAL PRIMARY KEY,
    booking_type VARCHAR(20) NOT NULL,      -- ROOM, SEVA
    booking_id VARCHAR(50) NOT NULL,        -- Reference to the booking
    old_status VARCHAR(20),
    new_status VARCHAR(20) NOT NULL,
    old_payment_status VARCHAR(20),
    new_payment_status VARCHAR(20),
    notes TEXT,
    changed_by VARCHAR(128),                -- User/admin who made the change
    changed_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_booking_type CHECK (booking_type IN ('ROOM', 'SEVA'))
);

CREATE INDEX idx_booking_history_booking ON booking_history(booking_type, booking_id);
CREATE INDEX idx_booking_history_date ON booking_history(changed_at DESC);

-- ==========================================
-- PAYMENT HISTORY TABLE
-- Track payment status changes
-- ==========================================
CREATE TABLE IF NOT EXISTS payment_history (
    id BIGSERIAL PRIMARY KEY,
    payment_id BIGINT NOT NULL,
    razorpay_order_id VARCHAR(100),
    old_status VARCHAR(20),
    new_status VARCHAR(20) NOT NULL,
    razorpay_event VARCHAR(50),             -- Webhook event type
    razorpay_event_id VARCHAR(100),         -- Razorpay event ID
    notes TEXT,
    raw_payload JSONB,                      -- Full webhook payload for debugging
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_payment_history_payment ON payment_history(payment_id);
CREATE INDEX idx_payment_history_order ON payment_history(razorpay_order_id);
CREATE INDEX idx_payment_history_date ON payment_history(created_at DESC);

-- ==========================================
-- USER ACTIVITY LOG
-- Track user actions for analytics and security
-- ==========================================
CREATE TABLE IF NOT EXISTS user_activity_logs (
    id BIGSERIAL PRIMARY KEY,
    user_uid VARCHAR(128) NOT NULL,
    activity_type VARCHAR(50) NOT NULL,     -- LOGIN, LOGOUT, VIEW, BOOK, DONATE, etc.
    activity_details TEXT,                  -- Additional context
    resource_type VARCHAR(50),              -- What was accessed (STOTRA, GALLERY, etc.)
    resource_id VARCHAR(100),               -- ID of accessed resource
    device_type VARCHAR(20),                -- android, ios, web
    device_info TEXT,                       -- Device model, OS version
    app_version VARCHAR(20),
    ip_address VARCHAR(50),
    location_info VARCHAR(255),             -- City/region from IP if available
    session_id VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_user_activity_user ON user_activity_logs(user_uid);
CREATE INDEX idx_user_activity_type ON user_activity_logs(activity_type);
CREATE INDEX idx_user_activity_date ON user_activity_logs(created_at DESC);
CREATE INDEX idx_user_activity_resource ON user_activity_logs(resource_type, resource_id);

-- Partition user activity logs by month for better performance
-- (Optional: uncomment if expecting high volume)
-- CREATE INDEX idx_user_activity_month ON user_activity_logs(date_trunc('month', created_at));

-- ==========================================
-- ADMIN ACTION LOG
-- Track admin/moderator actions
-- ==========================================
CREATE TABLE IF NOT EXISTS admin_action_logs (
    id BIGSERIAL PRIMARY KEY,
    admin_uid VARCHAR(128) NOT NULL,
    admin_email VARCHAR(255),
    action_type VARCHAR(50) NOT NULL,       -- CREATE, UPDATE, DELETE, APPROVE, REJECT, etc.
    target_type VARCHAR(100) NOT NULL,      -- What was modified
    target_id VARCHAR(100),                 -- ID of modified resource
    description TEXT,                       -- Human-readable description
    old_value TEXT,                         -- Before state (if applicable)
    new_value TEXT,                         -- After state (if applicable)
    ip_address VARCHAR(50),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_admin_action_admin ON admin_action_logs(admin_uid);
CREATE INDEX idx_admin_action_type ON admin_action_logs(action_type);
CREATE INDEX idx_admin_action_target ON admin_action_logs(target_type, target_id);
CREATE INDEX idx_admin_action_date ON admin_action_logs(created_at DESC);

-- ==========================================
-- NOTIFICATION DELIVERY LOG
-- Track push notification delivery attempts
-- ==========================================
CREATE TABLE IF NOT EXISTS notification_delivery_logs (
    id BIGSERIAL PRIMARY KEY,
    notification_id BIGINT NOT NULL,
    user_uid VARCHAR(128) NOT NULL,
    fcm_token VARCHAR(500),
    device_type VARCHAR(20),
    delivery_status VARCHAR(20) NOT NULL,   -- SENT, DELIVERED, FAILED, UNREGISTERED
    fcm_response_code VARCHAR(50),
    fcm_message_id VARCHAR(255),
    error_message TEXT,
    retry_count INTEGER DEFAULT 0,
    attempted_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    delivered_at TIMESTAMP,
    CONSTRAINT chk_delivery_status CHECK (delivery_status IN ('SENT', 'DELIVERED', 'FAILED', 'UNREGISTERED'))
);

CREATE INDEX idx_notification_delivery_notification ON notification_delivery_logs(notification_id);
CREATE INDEX idx_notification_delivery_user ON notification_delivery_logs(user_uid);
CREATE INDEX idx_notification_delivery_status ON notification_delivery_logs(delivery_status);
CREATE INDEX idx_notification_delivery_date ON notification_delivery_logs(attempted_at DESC);

-- ==========================================
-- SCHEDULED JOBS LOG
-- Track scheduled/cron job executions
-- ==========================================
CREATE TABLE IF NOT EXISTS scheduled_job_logs (
    id BIGSERIAL PRIMARY KEY,
    job_name VARCHAR(100) NOT NULL,
    job_type VARCHAR(50) NOT NULL,          -- CRON, SCHEDULED, MANUAL
    status VARCHAR(20) NOT NULL,            -- STARTED, COMPLETED, FAILED, CANCELLED
    started_at TIMESTAMP NOT NULL,
    completed_at TIMESTAMP,
    duration_ms BIGINT,
    records_processed INTEGER,
    error_message TEXT,
    stack_trace TEXT,
    details JSONB,
    CONSTRAINT chk_job_status CHECK (status IN ('STARTED', 'COMPLETED', 'FAILED', 'CANCELLED'))
);

CREATE INDEX idx_job_log_name ON scheduled_job_logs(job_name);
CREATE INDEX idx_job_log_status ON scheduled_job_logs(status);
CREATE INDEX idx_job_log_date ON scheduled_job_logs(started_at DESC);

-- ==========================================
-- API REQUEST LOG (for debugging/analytics)
-- ==========================================
CREATE TABLE IF NOT EXISTS api_request_logs (
    id BIGSERIAL PRIMARY KEY,
    request_id UUID NOT NULL,
    method VARCHAR(10) NOT NULL,
    uri VARCHAR(500) NOT NULL,
    query_params TEXT,
    user_uid VARCHAR(128),
    client_ip VARCHAR(50),
    user_agent TEXT,
    request_size INTEGER,
    response_status INTEGER,
    response_size INTEGER,
    duration_ms INTEGER,
    error_message TEXT,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_api_log_request ON api_request_logs(request_id);
CREATE INDEX idx_api_log_user ON api_request_logs(user_uid);
CREATE INDEX idx_api_log_uri ON api_request_logs(uri);
CREATE INDEX idx_api_log_status ON api_request_logs(response_status);
CREATE INDEX idx_api_log_date ON api_request_logs(created_at DESC);

-- Partial index for errors only
CREATE INDEX idx_api_log_errors ON api_request_logs(created_at DESC) WHERE response_status >= 400;

-- ==========================================
-- CLEANUP FUNCTION FOR OLD LOGS
-- Keeps logs for a configurable retention period
-- ==========================================
CREATE OR REPLACE FUNCTION cleanup_old_logs(retention_days INTEGER DEFAULT 90) 
RETURNS TABLE(table_name TEXT, deleted_count BIGINT) AS $$
DECLARE
    cutoff_date TIMESTAMP := NOW() - (retention_days || ' days')::INTERVAL;
BEGIN
    -- User activity logs - keep 90 days by default
    DELETE FROM user_activity_logs WHERE created_at < cutoff_date;
    RETURN QUERY SELECT 'user_activity_logs'::TEXT, COUNT(*)::BIGINT FROM user_activity_logs;
    
    -- API request logs - keep 30 days
    DELETE FROM api_request_logs WHERE created_at < NOW() - INTERVAL '30 days';
    RETURN QUERY SELECT 'api_request_logs'::TEXT, COUNT(*)::BIGINT FROM api_request_logs;
    
    -- Notification delivery logs - keep 60 days
    DELETE FROM notification_delivery_logs WHERE attempted_at < NOW() - INTERVAL '60 days';
    RETURN QUERY SELECT 'notification_delivery_logs'::TEXT, COUNT(*)::BIGINT FROM notification_delivery_logs;
    
    -- Keep audit_logs, admin_action_logs, and payment_history indefinitely (or longer)
END;
$$ LANGUAGE plpgsql;

-- Comment for usage
COMMENT ON FUNCTION cleanup_old_logs IS 
'Cleans up old log entries. Call periodically via cron job: SELECT * FROM cleanup_old_logs(90);';

