<?php
$conn = mysqli_connect(
    "sql306.infinityfree.com",   // host của bạn
    "if0_41763810",              // username
    "bookingthings",
    "if0_41763810_TÊNDB"         // ví dụ: if0_41763810_bookingdb
);

if (!$conn) {
    die("Kết nối thất bại: " . mysqli_connect_error());
}
?>