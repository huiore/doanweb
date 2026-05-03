CREATE DATABASE flight_booking;
USE flight_booking;
CREATE TABLE flights (
  id INT AUTO_INCREMENT PRIMARY KEY,
  from_city VARCHAR(50),
  to_city VARCHAR(50),
  price INT
);
INSERT INTO flights (from_city, to_city, price)
VALUES 
('Hà Nội', 'TP.HCM', 1500000),
('Đà Nẵng', 'Hà Nội', 1200000);
