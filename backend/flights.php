<?php
include "db.php";

try {
    $stmt = $pdo->query("SELECT * FROM flights");
    $flights = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode($flights);
} catch (PDOException $e) {
    echo json_encode(["message" => "Lỗi server", "error" => $e->getMessage()]);
}
