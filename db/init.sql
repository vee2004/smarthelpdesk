-- SmartHelpdesk Database Schema
-- Database: smarthelpdesk_db

CREATE DATABASE IF NOT EXISTS smarthelpdesk_db;
USE smarthelpdesk_db;

-- Tickets Table
CREATE TABLE IF NOT EXISTS tickets (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description VARCHAR(2000) NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'OPEN',
    priority VARCHAR(20) NOT NULL,
    ai_suggested_solution VARCHAR(5000),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_status (status),
    INDEX idx_priority (priority),
    INDEX idx_created_at (created_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Sample Data (Optional)
INSERT INTO tickets (title, description, status, priority, ai_suggested_solution) VALUES
('Laptop not turning on', 'My laptop does not power on when I press the power button', 'OPEN', 'HIGH', 'Try these steps: 1) Remove the battery and AC adapter, 2) Press and hold power button for 30 seconds, 3) Reconnect AC adapter only, 4) Try to power on'),
('Printer not working', 'Cannot print documents from my computer', 'OPEN', 'MEDIUM', 'Troubleshooting steps: 1) Check printer is powered on, 2) Verify printer cable connections, 3) Check printer queue for stuck jobs, 4) Restart print spooler service'),
('Email sync issue', 'Emails are not syncing on my phone', 'IN_PROGRESS', 'LOW', 'Follow these steps: 1) Check internet connection, 2) Verify email account credentials, 3) Remove and re-add email account, 4) Clear email app cache');
