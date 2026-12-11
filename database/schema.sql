SET NAMES utf8mb4;

CREATE DATABASE IF NOT EXISTS pepiniere
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
USE pepiniere;

DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS categorii;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(100) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  parola_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE categorii (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  nume VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE tasks (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  user_id INT UNSIGNED NOT NULL,
  categorie_id INT UNSIGNED NULL,
  titlu VARCHAR(100) NOT NULL,
  gata BOOLEAN NOT NULL DEFAULT FALSE,
  prioritate ENUM('mica', 'medie', 'mare') NOT NULL DEFAULT 'medie',
  created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_tasks_user
    FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
  CONSTRAINT fk_tasks_categorie
    FOREIGN KEY (categorie_id) REFERENCES categorii (id) ON DELETE SET NULL,
  INDEX idx_tasks_user (user_id)
);

-- Date inițiale
INSERT INTO categorii (nume) VALUES
  ('Bonsai de interior'),
  ('Bonsai de exterior'),
  ('Plante exotice');

INSERT INTO users (id, nume, email, parola_hash) VALUES
  (1, 'Ana Demo', 'ana@pepiniere.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC'),
  (2, 'Bogdan Demo', 'bogdan@pepiniere.local',
   '$2b$10$HFA5AEE1YiIQ3gqqta6b9.yxY9arLAxWj9EVfMuje3PeDMuipcoEC');

INSERT INTO tasks (user_id, categorie_id, titlu, gata, prioritate) VALUES
  (1, 1, 'Ficus Retusa 12 ani', FALSE, 'medie'),
  (1, 2, 'Pinus Thunbergii (Pin Negru Japonez)', TRUE, 'mare'),
  (1, 2, 'Acer Palmatum (Arțar Japonez)', FALSE, 'medie'),
  (2, 3, 'Udat și fertilizat Juniperus', FALSE, 'mare'),
  (2, NULL, 'Bonsai fără categorie', FALSE, 'medie');