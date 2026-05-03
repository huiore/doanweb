<?php include "config.php"; ?>

<form method="POST">
    <input type="text" name="username" placeholder="Username" required>
    <input type="password" name="password" placeholder="Password" required>
    <button name="register">Đăng ký</button>
</form>

<?php
if (isset($_POST['register'])) {
    $u = $_POST['username'];
    $p = $_POST['password'];

    mysqli_query($conn, "INSERT INTO users(username, password) VALUES('$u','$p')");
    echo "Đăng ký thành công!";
}
?>