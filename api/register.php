<?php
require "cors.php";
require "config.php";
require "helpers.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    respond_error("Method tidak diizinkan.", 405);
}

$body = json_decode(file_get_contents("php://input"), true);

$name = trim($body["name"] ?? "");
$email = trim(strtolower($body["email"] ?? ""));
$password = $body["password"] ?? "";
$phone = trim($body["phone"] ?? "");

if ($name === "" || $email === "" || $password === "") {
    respond_error("Nama, email, dan kata sandi wajib diisi.");
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond_error("Format email tidak valid.");
}

if (strlen($password) < 6) {
    respond_error("Kata sandi minimal 6 karakter.");
}

// Cek email sudah terdaftar atau belum
$stmt = $pdo->prepare("SELECT id FROM users WHERE email = ?");
$stmt->execute([$email]);
if ($stmt->fetch()) {
    respond_error("Email sudah terdaftar. Silakan masuk.");
}

$passwordHash = password_hash($password, PASSWORD_DEFAULT);
$token = bin2hex(random_bytes(32));

$stmt = $pdo->prepare(
    "INSERT INTO users (name, email, password_hash, phone, tier, points, next_tier, preferences, token)
     VALUES (?, ?, ?, ?, 'Bronze Member', 0, 500, 'Kopi,Snack & Dessert', ?)"
);
$stmt->execute([$name, $email, $passwordHash, $phone, $token]);

$userId = $pdo->lastInsertId();

$stmt = $pdo->prepare("SELECT * FROM users WHERE id = ?");
$stmt->execute([$userId]);
$user = $stmt->fetch();

respond_success(format_user($user), ["message" => "Registrasi berhasil, selamat datang di CoffeeZen!"]);
