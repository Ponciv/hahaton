CREATE DATABASE IF NOT EXISTS collably
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE collably;


CREATE TABLE users (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,

    email VARCHAR(80) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,

    name VARCHAR(50) NOT NULL,
    handle VARCHAR(30) NOT NULL,

    location VARCHAR(40) DEFAULT NULL,
    bio VARCHAR(200) DEFAULT NULL,
    about VARCHAR(300) DEFAULT NULL,

    telegram VARCHAR(60) DEFAULT NULL,

    tags VARCHAR(255) DEFAULT NULL,

    avatar TEXT DEFAULT NULL,

    role ENUM('user', 'admin')
        NOT NULL DEFAULT 'user',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),

    UNIQUE KEY uq_users_email (email),
    UNIQUE KEY uq_users_handle (handle)
) ENGINE=InnoDB;



CREATE TABLE projects (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,

    user_id INT UNSIGNED NOT NULL,

    title VARCHAR(80) NOT NULL,
    description VARCHAR(300) NOT NULL,

    icon ENUM(
        'laptop',
        'chart',
        'phone',
        'box',
        'star'
    ) NOT NULL DEFAULT 'laptop',

    status ENUM(
        'active',
        'archive',
        'done'
    ) NOT NULL DEFAULT 'active',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NULL DEFAULT NULL,

    PRIMARY KEY (id),

    KEY idx_projects_user_id (user_id),

    CONSTRAINT fk_projects_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE applications (
    id INT UNSIGNED NOT NULL AUTO_INCREMENT,

    project_id INT UNSIGNED NOT NULL,
    user_id INT UNSIGNED NOT NULL,

    status ENUM(
        'pending',
        'accepted',
        'rejected'
    ) NOT NULL DEFAULT 'pending',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    UNIQUE KEY uq_application (project_id, user_id),

    KEY idx_applications_project_id (project_id),
    KEY idx_applications_user_id (user_id),

    CONSTRAINT fk_app_project
        FOREIGN KEY (project_id)
        REFERENCES projects(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_app_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;