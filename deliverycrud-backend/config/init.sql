-- Crear la base de datos si no existe
CREATE DATABASE IF NOT EXISTS deliverycrud;

-- Usar la base de datos
USE deliverycrud;

-- Crear tabla de perfiles si no existe
CREATE TABLE IF NOT EXISTS profiles (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id VARCHAR(255) NOT NULL,
    phone VARCHAR(9),
    address TEXT,
    dni VARCHAR(7),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    UNIQUE KEY unique_user_id (user_id)
); 