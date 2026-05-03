<?php include "config.php"; ?>

<form method="POST">
    <input type="text" name="username" placeholder="Username">
    <input type="password" name="password" placeholder="Password">
    <button name="login">Đăng nhập</button>
</form>

<?php
if (isset($_POST['login'])) {
    $u = $_POST['username'];
    $p = $_POST['password'];

    $res = mysqli_query($conn, "SELECT * FROM users WHERE username='$u' AND password='$p'");

    if (mysqli_num_rows($res) > 0) {
        echo "Login thành công!";
    } else {
        echo "Sai tài khoản!";
    }
}
?>