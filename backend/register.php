<?php
include "db.php";
header('Content-Type: application/json');

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['full_name']) || !isset($data['email']) || !isset($data['password'])) {
    echo json_encode(["message" => "Vui lòng nhập đầy đủ thông tin"]);
    exit;
}

$name = $data['full_name'];
$email = $data['email'];
$password = password_hash($data['password'], PASSWORD_DEFAULT);

try {
    // Sửa full_name thành name
    $stmt = $pdo->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    $stmt->execute([$name, $email, $password]);
    echo json_encode(["message" => "Đăng ký thành công"]);
} catch (PDOException $e) {
    if ($e->getCode() == 23000) {
        echo json_encode(["message" => "Email đã tồn tại"]);
    } else {
        echo json_encode(["message" => "Lỗi server: " . $e->getMessage()]);
    }
}
