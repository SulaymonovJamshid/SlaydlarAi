-- =============================================
-- MavzuAI Database Schema (PostgreSQL)
-- =============================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =============================================
-- USERS TABLE
-- =============================================
CREATE TABLE users (
    id            UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name          VARCHAR(100) NOT NULL,
    email         VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    phone         VARCHAR(20),
    role          VARCHAR(20) DEFAULT 'student' CHECK (role IN ('student', 'admin')),
    balance       DECIMAL(10,2) DEFAULT 0.00,
    is_verified   BOOLEAN DEFAULT FALSE,
    created_at    TIMESTAMPTZ DEFAULT NOW(),
    updated_at    TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_email ON users(email);

-- =============================================
-- ORDERS / REQUESTS TABLE
-- =============================================
CREATE TABLE orders (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id         UUID REFERENCES users(id) ON DELETE SET NULL,
    topic           TEXT NOT NULL,
    format          VARCHAR(10) NOT NULL CHECK (format IN ('pptx', 'docx', 'pdf', 'txt')),
    language        VARCHAR(5) NOT NULL CHECK (language IN ('uz', 'ru', 'en')),
    slide_count     INTEGER DEFAULT 10,
    additional_info TEXT,
    price           DECIMAL(10,2) DEFAULT 7000.00,
    status          VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'paid', 'generating', 'completed', 'failed', 'refunded')),
    error_message   TEXT,
    created_at      TIMESTAMPTZ DEFAULT NOW(),
    completed_at    TIMESTAMPTZ,
    ip_address      INET,
    user_agent      TEXT
);

CREATE INDEX idx_orders_user_id ON orders(user_id);
CREATE INDEX idx_orders_status ON orders(status);
CREATE INDEX idx_orders_created_at ON orders(created_at DESC);

-- =============================================
-- GENERATED FILES TABLE
-- =============================================
CREATE TABLE generated_files (
    id           UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id     UUID UNIQUE REFERENCES orders(id) ON DELETE CASCADE,
    filename     VARCHAR(255) NOT NULL,
    file_path    TEXT NOT NULL,
    file_size    INTEGER,
    download_url TEXT,
    expires_at   TIMESTAMPTZ DEFAULT (NOW() + INTERVAL '7 days'),
    download_count INTEGER DEFAULT 0,
    created_at   TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_generated_files_order_id ON generated_files(order_id);
CREATE INDEX idx_generated_files_expires_at ON generated_files(expires_at);

-- =============================================
-- PAYMENTS TABLE
-- =============================================
CREATE TABLE payments (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id          UUID REFERENCES orders(id) ON DELETE CASCADE,
    user_id           UUID REFERENCES users(id) ON DELETE SET NULL,
    amount            DECIMAL(10,2) NOT NULL DEFAULT 7000.00,
    currency          VARCHAR(3) DEFAULT 'UZS',
    payment_method    VARCHAR(20) NOT NULL CHECK (payment_method IN ('click', 'payme', 'uzum')),
    payment_status    VARCHAR(20) DEFAULT 'pending' CHECK (payment_status IN ('pending', 'processing', 'completed', 'failed', 'refunded')),
    transaction_id    VARCHAR(255),               -- External payment gateway ID
    external_order_id VARCHAR(255),               -- ID sent to payment gateway
    phone             VARCHAR(20),
    paid_at           TIMESTAMPTZ,
    created_at        TIMESTAMPTZ DEFAULT NOW(),
    updated_at        TIMESTAMPTZ DEFAULT NOW(),
    raw_response      JSONB                        -- Store raw gateway response
);

CREATE INDEX idx_payments_order_id ON payments(order_id);
CREATE INDEX idx_payments_transaction_id ON payments(transaction_id);
CREATE INDEX idx_payments_status ON payments(payment_status);

-- =============================================
-- AI GENERATION LOGS
-- =============================================
CREATE TABLE ai_logs (
    id              UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    order_id        UUID REFERENCES orders(id) ON DELETE CASCADE,
    prompt_tokens   INTEGER,
    response_tokens INTEGER,
    total_tokens    INTEGER,
    model           VARCHAR(50) DEFAULT 'claude-sonnet-4-20250514',
    duration_ms     INTEGER,
    success         BOOLEAN DEFAULT TRUE,
    error           TEXT,
    created_at      TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_ai_logs_order_id ON ai_logs(order_id);
CREATE INDEX idx_ai_logs_created_at ON ai_logs(created_at DESC);

-- =============================================
-- ADMIN ANALYTICS VIEW
-- =============================================
CREATE VIEW admin_stats AS
SELECT
    DATE(o.created_at) AS date,
    COUNT(o.id) AS total_orders,
    COUNT(CASE WHEN o.status = 'completed' THEN 1 END) AS completed_orders,
    COUNT(CASE WHEN o.status = 'failed' THEN 1 END) AS failed_orders,
    SUM(CASE WHEN p.payment_status = 'completed' THEN p.amount ELSE 0 END) AS total_revenue,
    COUNT(DISTINCT o.user_id) AS unique_users,
    AVG(CASE WHEN o.status = 'completed' THEN EXTRACT(EPOCH FROM (o.completed_at - o.created_at)) END) AS avg_completion_seconds
FROM orders o
LEFT JOIN payments p ON p.order_id = o.id
GROUP BY DATE(o.created_at)
ORDER BY date DESC;

-- =============================================
-- FORMAT STATISTICS VIEW
-- =============================================
CREATE VIEW format_stats AS
SELECT
    format,
    COUNT(*) AS total_requests,
    COUNT(CASE WHEN status = 'completed' THEN 1 END) AS completed,
    ROUND(COUNT(CASE WHEN status = 'completed' THEN 1 END)::DECIMAL / COUNT(*) * 100, 1) AS success_rate
FROM orders
GROUP BY format
ORDER BY total_requests DESC;

-- =============================================
-- UPDATE TRIGGERS
-- =============================================
CREATE OR REPLACE FUNCTION update_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

CREATE TRIGGER payments_updated_at
    BEFORE UPDATE ON payments
    FOR EACH ROW EXECUTE FUNCTION update_updated_at();

-- =============================================
-- SEED DATA (for development)
-- =============================================
-- INSERT INTO users (name, email, password_hash, role, balance) VALUES
-- ('Admin', 'admin@mavzuai.uz', '$2b$12$...hashed...', 'admin', 0),
-- ('Test Student', 'student@test.uz', '$2b$12$...hashed...', 'student', 50000);
