<?php
require "cors.php";
require "config.php";
require "helpers.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond_error("Method tidak diizinkan.", 405);
}

$body = json_decode(file_get_contents("php://input"), true);

$email = trim(strtolower($body["email"] ?? ""));
$password = $body["password"] ?? "";

if ($email === "" || $password === "") {
    respond_error("Email dan kata sandi wajib diisi.");
}

$stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? LIMIT 1");
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user["password_hash"])) {
    respond_error("Email atau kata sandi salah.", 401);
}

// Buat token baru setiap kali login
$token = bin2hex(random_bytes(32));
$stmt = $pdo->prepare("UPDATE users SET token = ? WHERE id = ?");
$stmt->execute([$token, $user["id"]]);
$user["token"] = $token;

respond_success(format_user($user), ["message" => "Berhasil masuk."]);
