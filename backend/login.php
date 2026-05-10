<?php
ob_start(); // Bắt đầu đệm đầu ra
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

if (!isset($data['email']) || !isset($data['password'])) {
    ob_clean();
    echo json_encode(["message" => "Vui lòng nhập email và mật khẩu"]);
    exit;
}

$email = $data['email'];
$password = $data['password'];

try {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ?");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    ob_clean(); // Xóa sạch mọi thứ đã in ra trước đó (nếu có lỗi/cảnh báo)

    if ($user) {
        $is_valid = false;
        if (password_verify($password, $user['password'])) {
            $is_valid = true;
        } else if ($password === $user['password']) {
            $is_valid = true;
        }

        if ($is_valid) {
            echo json_encode([
                "message" => "Đăng nhập thành công",
                "user" => [
                    "id" => $user['id'],
                    "full_name" => $user['name'],
                    "email" => $user['email']
                ]
            ]);
        } else {
            echo json_encode(["message" => "Mật khẩu không chính xác"]);
        }
    } else {
        echo json_encode(["message" => "Email không tồn tại"]);
    }
} catch (PDOException $e) {
    ob_clean();
    echo json_encode(["message" => "Lỗi server: " . $e->getMessage()]);
}
