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
    location VARCHAR(40) NULL,
    bio VARCHAR(200) NULL,
    about VARCHAR(300) NULL,
    contact_email VARCHAR(80) NULL,
    telegram VARCHAR(60) NULL,
    avatar_url VARCHAR(2048) NULL,
    reputation_points INT NOT NULL DEFAULT 0,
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
    KEY idx_users_active (is_active),
    CONSTRAINT chk_users_handle
        CHECK (handle REGEXP '^@[A-Za-z0-9_]{2,29}$')
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS user_tags (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    tag VARCHAR(20) NOT NULL,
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
    profile_skin ENUM('cream', 'lavender', 'sky', 'mint', 'rose', 'sand', 'ice', 'peach')
        NOT NULL DEFAULT 'cream',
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
    status ENUM('active', 'archive') NOT NULL DEFAULT 'active',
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

CREATE TABLE IF NOT EXISTS project_members (
    project_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    role_title VARCHAR(80) NULL,
    joined_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (project_id, user_id),
    KEY idx_members_user (user_id),
    CONSTRAINT fk_members_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_members_user
        FOREIGN KEY (user_id) REFERENCES users(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS vacancies (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    project_id BIGINT UNSIGNED NOT NULL,
    title VARCHAR(80) NOT NULL,
    work_format ENUM('remote', 'onsite', 'hybrid', 'flexible')
        NOT NULL DEFAULT 'remote',
    skills VARCHAR(120) NULL,
    description VARCHAR(300) NOT NULL,
    is_open BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_vacancies_project (project_id),
    KEY idx_vacancies_open_created (is_open, created_at),
    CONSTRAINT fk_vacancies_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS applications (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    project_id BIGINT UNSIGNED NOT NULL,
    vacancy_id BIGINT UNSIGNED NULL,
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
    KEY idx_applications_vacancy (vacancy_id),
    CONSTRAINT fk_applications_project
        FOREIGN KEY (project_id) REFERENCES projects(id)
        ON DELETE CASCADE,
    CONSTRAINT fk_applications_vacancy
        FOREIGN KEY (vacancy_id) REFERENCES vacancies(id)
        ON DELETE SET NULL,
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
    KEY idx_notifications_project (related_project_id),
    KEY idx_notifications_application (related_application_id),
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

CREATE TABLE IF NOT EXISTS saved_projects (
    user_id BIGINT UNSIGNED NOT NULL,
    project_id BIGINT UNSIGNED NOT NULL,
    saved_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (user_id, project_id),
    KEY idx_saved_projects_project (project_id),
    CONSTRAINT fk_saved_projects_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_saved_projects_project
        FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS project_comments (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    project_id BIGINT UNSIGNED NOT NULL,
    user_id BIGINT UNSIGNED NOT NULL,
    parent_id BIGINT UNSIGNED NULL,
    body VARCHAR(2000) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_project_comments_project_created (project_id, created_at),
    KEY idx_project_comments_user (user_id),
    KEY idx_project_comments_parent (parent_id),
    CONSTRAINT fk_project_comments_project
        FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    CONSTRAINT fk_project_comments_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_project_comments_parent
        FOREIGN KEY (parent_id) REFERENCES project_comments(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE IF NOT EXISTS reputation_history (
    id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
    user_id BIGINT UNSIGNED NOT NULL,
    points INT NOT NULL,
    reason VARCHAR(180) NOT NULL,
    related_project_id BIGINT UNSIGNED NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id),
    KEY idx_reputation_user_created (user_id, created_at),
    KEY idx_reputation_project (related_project_id),
    CONSTRAINT fk_reputation_user
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
    CONSTRAINT fk_reputation_project
        FOREIGN KEY (related_project_id) REFERENCES projects(id) ON DELETE SET NULL
) ENGINE=InnoDB;

CREATE OR REPLACE VIEW project_list AS
SELECT
    p.id,
    p.user_id,
    u.name AS owner_name,
    u.handle AS owner_handle,
    u.avatar_url AS owner_avatar_url,
    p.title,
    p.description,
    p.icon,
    p.status,
    p.created_at,
    p.updated_at,
    (
        SELECT COUNT(*)
        FROM applications a
        WHERE a.project_id = p.id
    ) AS responses
FROM projects p
JOIN users u ON u.id = p.user_id;

DROP TRIGGER IF EXISTS trg_user_tags_limit;
DROP TRIGGER IF EXISTS trg_user_tags_limit_update;
DROP TRIGGER IF EXISTS trg_projects_add_owner;
DROP TRIGGER IF EXISTS trg_applications_rules;
DROP TRIGGER IF EXISTS trg_applications_rules_update;

DELIMITER //

CREATE TRIGGER trg_user_tags_limit
BEFORE INSERT ON user_tags
FOR EACH ROW
BEGIN
    IF (
        SELECT COUNT(*)
        FROM user_tags
        WHERE user_id = NEW.user_id
    ) >= 10 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Лимит тегов: 10';
    END IF;
END//

CREATE TRIGGER trg_user_tags_limit_update
BEFORE UPDATE ON user_tags
FOR EACH ROW
BEGIN
    IF NEW.user_id <> OLD.user_id AND (
        SELECT COUNT(*)
        FROM user_tags
        WHERE user_id = NEW.user_id
    ) >= 10 THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Лимит тегов: 10';
    END IF;
END//

CREATE TRIGGER trg_projects_add_owner
AFTER INSERT ON projects
FOR EACH ROW
BEGIN
    INSERT INTO project_members (project_id, user_id, role_title)
    VALUES (NEW.id, NEW.user_id, 'Владелец');
END//

CREATE TRIGGER trg_applications_rules
BEFORE INSERT ON applications
FOR EACH ROW
BEGIN
    DECLARE v_owner BIGINT UNSIGNED DEFAULT NULL;
    DECLARE v_project_status VARCHAR(10) DEFAULT NULL;
    DECLARE v_vacancy_project BIGINT UNSIGNED DEFAULT NULL;
    DECLARE v_vacancy_open BOOLEAN DEFAULT NULL;

    SELECT user_id, status
    INTO v_owner, v_project_status
    FROM projects
    WHERE id = NEW.project_id;

    IF v_owner = NEW.user_id THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Нельзя откликнуться на свой проект';
    END IF;

    IF v_project_status IS NULL OR v_project_status <> 'active' THEN
        SIGNAL SQLSTATE '45000'
            SET MESSAGE_TEXT = 'Проект закрыт';
    END IF;

    IF NEW.vacancy_id IS NOT NULL THEN
        SELECT project_id, is_open
        INTO v_vacancy_project, v_vacancy_open
        FROM vacancies
        WHERE id = NEW.vacancy_id;

        IF v_vacancy_project IS NULL OR v_vacancy_project <> NEW.project_id THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'Чужая вакансия';
        END IF;

        IF v_vacancy_open = FALSE THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'Вакансия закрыта';
        END IF;
    END IF;
END//

CREATE TRIGGER trg_applications_rules_update
BEFORE UPDATE ON applications
FOR EACH ROW
BEGIN
    DECLARE v_owner BIGINT UNSIGNED DEFAULT NULL;
    DECLARE v_project_status VARCHAR(10) DEFAULT NULL;
    DECLARE v_vacancy_project BIGINT UNSIGNED DEFAULT NULL;
    DECLARE v_vacancy_open BOOLEAN DEFAULT NULL;

    IF NOT (NEW.project_id <=> OLD.project_id)
        OR NOT (NEW.vacancy_id <=> OLD.vacancy_id)
        OR NOT (NEW.user_id <=> OLD.user_id) THEN

        SELECT user_id, status
        INTO v_owner, v_project_status
        FROM projects
        WHERE id = NEW.project_id;

        IF v_owner = NEW.user_id THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'Нельзя откликнуться на свой проект';
        END IF;

        IF v_project_status IS NULL OR v_project_status <> 'active' THEN
            SIGNAL SQLSTATE '45000'
                SET MESSAGE_TEXT = 'Проект закрыт';
        END IF;

        IF NEW.vacancy_id IS NOT NULL THEN
            SELECT project_id, is_open
            INTO v_vacancy_project, v_vacancy_open
            FROM vacancies
            WHERE id = NEW.vacancy_id;

            IF v_vacancy_project IS NULL OR v_vacancy_project <> NEW.project_id THEN
                SIGNAL SQLSTATE '45000'
                    SET MESSAGE_TEXT = 'Чужая вакансия';
            END IF;

            IF v_vacancy_open = FALSE THEN
                SIGNAL SQLSTATE '45000'
                    SET MESSAGE_TEXT = 'Вакансия закрыта';
            END IF;
        END IF;
    END IF;
END//
DELIMITER ;
