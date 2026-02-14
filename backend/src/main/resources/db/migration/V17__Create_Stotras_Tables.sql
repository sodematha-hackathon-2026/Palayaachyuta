-- V17: Create Stotras and Stotra Verses tables
-- This migration creates tables for managing stotras with CRUD support

-- Create stotras table
CREATE TABLE IF NOT EXISTS stotras (
    id BIGSERIAL PRIMARY KEY,
    stotra_id VARCHAR(50) UNIQUE NOT NULL,
    title VARCHAR(255) NOT NULL,
    title_kannada VARCHAR(255),
    title_sanskrit VARCHAR(255),
    author VARCHAR(255),
    category VARCHAR(20) NOT NULL DEFAULT 'stotra',
    subcategory VARCHAR(100),
    duration VARCHAR(20),
    audio_url VARCHAR(500),
    source VARCHAR(20) DEFAULT 'local',
    audio_source VARCHAR(20),
    description TEXT,
    benefits VARCHAR(500),
    featured BOOLEAN NOT NULL DEFAULT false,
    is_active BOOLEAN NOT NULL DEFAULT true,
    display_order INTEGER DEFAULT 0,
    play_count BIGINT NOT NULL DEFAULT 0,
    download_count BIGINT NOT NULL DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    created_by VARCHAR(128),
    updated_by VARCHAR(128)
);

-- Create stotra_verses table
CREATE TABLE IF NOT EXISTS stotra_verses (
    id BIGSERIAL PRIMARY KEY,
    stotra_id BIGINT NOT NULL REFERENCES stotras(id) ON DELETE CASCADE,
    verse_number INTEGER NOT NULL,
    kannada_text TEXT,
    english_text TEXT,
    sanskrit_text TEXT,
    start_time_seconds DOUBLE PRECISION,
    end_time_seconds DOUBLE PRECISION,
    CONSTRAINT unique_stotra_verse UNIQUE (stotra_id, verse_number)
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_stotras_category ON stotras(category);
CREATE INDEX IF NOT EXISTS idx_stotras_subcategory ON stotras(subcategory);
CREATE INDEX IF NOT EXISTS idx_stotras_active ON stotras(is_active);
CREATE INDEX IF NOT EXISTS idx_stotras_featured ON stotras(featured);
CREATE INDEX IF NOT EXISTS idx_stotras_display_order ON stotras(display_order);
CREATE INDEX IF NOT EXISTS idx_stotra_verses_stotra ON stotra_verses(stotra_id);
CREATE INDEX IF NOT EXISTS idx_stotra_verses_number ON stotra_verses(verse_number);

-- Create trigger to auto-update updated_at
CREATE OR REPLACE FUNCTION update_stotras_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

DROP TRIGGER IF EXISTS trigger_stotras_updated_at ON stotras;
CREATE TRIGGER trigger_stotras_updated_at
    BEFORE UPDATE ON stotras
    FOR EACH ROW
    EXECUTE FUNCTION update_stotras_updated_at();

-- Add comments
COMMENT ON TABLE stotras IS 'Devotional hymns, prayers and songs';
COMMENT ON TABLE stotra_verses IS 'Individual verses of stotras in multiple languages';
COMMENT ON COLUMN stotras.stotra_id IS 'String ID for mobile app compatibility';
COMMENT ON COLUMN stotras.category IS 'stotra or song';
COMMENT ON COLUMN stotras.source IS 'local (bundled) or remote (cloud)';
COMMENT ON COLUMN stotras.audio_source IS 'bundled or cloud';
