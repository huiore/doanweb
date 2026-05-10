CREATE DATABASE flight_booking;
USE flight_booking;
CREATE TABLE flights (
  id INT AUTO_INCREMENT PRIMARY KEY,
  from_city VARCHAR(50),
  to_city VARCHAR(50),
  price INT
);

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO flights (from_city, to_city, price)
VALUES 
('Hà Nội', 'TP.HCM', 1500000),
('Đà Nẵng', 'Hà Nội', 1200000);
