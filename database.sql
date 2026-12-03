CREATE DATABASE IF NOT EXISTS collably
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_0900_ai_ci;
USE collably;
CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    email VARCHAR(254) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    name VARCHAR(50) NOT NULL,
    handle VARCHAR(30) NOT NULL,
    location VARCHAR(120) NULL,
    bio VARCHAR(200) NULL,
    about VARCHAR(300) NULL,
    telegram VARCHAR(60) NULL,
    avatar_url VARCHAR(2048) NULL,
    role ENUM('user', 'admin') NOT NULL DEFAULT 'user',
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    email_verified_at TIMESTAMP NULL DEFAULT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_users_email (email),
    UNIQUE KEY uq_users_handle (handle),
    KEY idx_users_role (role),
    KEY idx_users_active (is_active)
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS user_tags (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    tag VARCHAR(40) NOT NULL,
    PRIMARY KEY (id),
    UNIQUE KEY uq_user_tag (user_id, tag),
    KEY idx_user_tags_tag (tag),
    CONSTRAINT fk_user_tags_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS user_settings (
    user_id BIGINT UNSIGNED NOT NULL,
    theme_base ENUM('white', 'gray', 'black') NOT NULL DEFAULT 'black',
    theme_accent VARCHAR(20) NOT NULL DEFAULT 'orange',
    notifications_enabled BOOLEAN NOT NULL DEFAULT TRUE,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id),
    CONSTRAINT fk_user_settings_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS projects (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(80) NOT NULL,
    description VARCHAR(300) NOT NULL,
    icon ENUM('laptop', 'chart', 'phone', 'box', 'star')
        NOT NULL DEFAULT 'laptop',
    status ENUM('active', 'archive', 'done')
        NOT NULL DEFAULT 'active',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_projects_user_status (user_id, status),
    KEY idx_projects_status_created (status, created_at),
    CONSTRAINT fk_projects_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS applications (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    project_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    message VARCHAR(1000) NULL,
    status ENUM('pending', 'accepted', 'rejected')
        NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    UNIQUE KEY uq_application_project_user (project_id, user_id),
    KEY idx_applications_project_status (project_id, status),
    KEY idx_applications_user_created (user_id, created_at),
    CONSTRAINT fk_applications_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_applications_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;
CREATE TABLE IF NOT EXISTS notifications (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    type VARCHAR(50) NOT NULL,
    title VARCHAR(180) NOT NULL,
    body VARCHAR(1000) NULL,
    related_project_id BIGINT UNSIGNED NULL,
    related_application_id BIGINT UNSIGNED NULL,
    is_read BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    read_at TIMESTAMP NULL DEFAULT NULL,
    PRIMARY KEY (id),
    KEY idx_notifications_user_unread (user_id, is_read, created_at),
    CONSTRAINT fk_notifications_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_notifications_project
        FOREIGN KEY (related_project_id) REFERENCES projects(id)
        ON DELETE SET NULL,
    CONSTRAINT fk_notifications_application
        FOREIGN KEY (related_application_id) REFERENCES applications(id)
        ON DELETE SET NULL
) ENGINE=InnoDB;
CREATE OR REPLACE VIEW project_list AS
SELECT
    p.id,
    p.user_id,
    p.title,
    p.description,
    p.icon,
    p.status,
    p.created_at,
    p.updated_at,
    COUNT(a.id) AS responses
FROM projects p
LEFT JOIN applications a ON a.project_id = p.id
GROUP BY
    p.id, p.user_id, p.title, p.description, p.icon,
    p.status, p.created_at, p.updated_at;
