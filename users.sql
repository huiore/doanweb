-- 1. Khởi tạo Database
CREATE DATABASE IF NOT EXISTS `if0_41763810_bookingdb` 
CHARACTER SET utf8mb4 
COLLATE utf8mb4_unicode_ci;

USE `if0_41763810_bookingdb`;

-- 2. Tắt kiểm tra khóa ngoại tạm thời để xóa bảng cũ không bị lỗi
SET FOREIGN_KEY_CHECKS = 0;
DROP TABLE IF EXISTS `bookings`;
DROP TABLE IF EXISTS `rooms`;
DROP TABLE IF EXISTS `users`;
SET FOREIGN_KEY_CHECKS = 1;

-- 3. Bảng Người dùng (Users)
CREATE TABLE `users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(100) NOT NULL,
  `password` VARCHAR(255) NOT NULL,
  `phone` VARCHAR(20) DEFAULT NULL,
  `role` ENUM('user', 'admin') DEFAULT 'user',
  `status` ENUM('active', 'inactive') DEFAULT 'active',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  UNIQUE KEY `email_unique` (`email`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 4. Bảng Phòng (Rooms)
CREATE TABLE `rooms` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `room_number` VARCHAR(10) NOT NULL,
  `type` ENUM('Standard', 'Deluxe', 'Suite') DEFAULT 'Standard',
  `price` DECIMAL(12, 2) NOT NULL,
  `description` TEXT,
  `is_available` BOOLEAN DEFAULT TRUE,
  PRIMARY KEY (`id`),
  UNIQUE KEY `room_num_unique` (`room_number`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 5. Bảng Đặt phòng (Bookings) - Liên kết Users và Rooms
CREATE TABLE `bookings` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `user_id` INT NOT NULL,
  `room_id` INT NOT NULL,
  `check_in` DATE NOT NULL,
  `check_out` DATE NOT NULL,
  `total_price` DECIMAL(12, 2) NOT NULL,
  `status` ENUM('pending', 'confirmed', 'cancelled', 'completed') DEFAULT 'pending',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  -- Thiết lập khóa ngoại
  CONSTRAINT `fk_booking_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE,
  CONSTRAINT `fk_booking_room` FOREIGN KEY (`room_id`) REFERENCES `rooms` (`id`) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- 6. Chèn dữ liệu mẫu (Dummy Data)
INSERT INTO `users` (`name`, `email`, `password`, `phone`, `role`) VALUES
('Quản trị viên', 'admin@booking.com', 'admin123', '0123456789', 'admin'),
('Nguyễn Văn A', 'vana@gmail.com', 'pass123', '0988123456', 'user'),
('Lê Thị B', 'thib@gmail.com', 'pass123', '0977654321', 'user');

INSERT INTO `rooms` (`room_number`, `type`, `price`, `description`) VALUES
('101', 'Standard', 500000, 'Phòng tiêu chuẩn, 1 giường đơn'),
('102', 'Standard', 550000, 'Phòng tiêu chuẩn, có cửa sổ'),
('201', 'Deluxe', 1200000, 'Phòng hạng sang, view biển'),
('301', 'Suite', 2500000, 'Phòng tổng thống, đầy đủ tiện nghi');

INSERT INTO `bookings` (`user_id`, `room_id`, `check_in`, `check_out`, `total_price`, `status`) VALUES
(2, 3, '2024-06-01', '2024-06-03', 2400000, 'confirmed'),
(3, 1, '2024-06-10', '2024-06-11', 500000, 'pending');

-- 7. Truy vấn kiểm tra kết nối giữa các bảng (Join)
-- Lấy danh sách: Tên khách hàng - Số phòng - Ngày nhận phòng
SELECT 
    u.name AS 'Khách hàng', 
    r.room_number AS 'Số phòng', 
    b.check_in AS 'Ngày nhận',
    b.status AS 'Trạng thái'
FROM bookings b
JOIN users u ON b.user_id = u.id
JOIN rooms r ON b.room_id = r.id;