<?php include "config.php"; ?>
<!DOCTYPE html>
<html>
<head>
    <title>Booking Website</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <h1>🌍 Booking Hotel & Flight</h1>
    
    <a href="login.php">Đăng nhập</a> |
    <a href="register.php">Đăng ký</a>

    <h2>Đặt phòng</h2>
    <form action="booking.php" method="POST">
        <input type="text" name="name" placeholder="Tên của bạn" required>
        <input type="text" name="room" placeholder="Loại phòng" required>
        <button type="submit">Đặt ngay</button>
    </form>
</body>
</html>