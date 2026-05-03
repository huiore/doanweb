<?php
include "config.php";

$name = $_POST['name'];
$room = $_POST['room'];

mysqli_query($conn, "INSERT INTO bookings(name, room) VALUES('$name','$room')");

echo "Đặt phòng thành công!";
?>