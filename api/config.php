<?php
// =========================================================
// Konfigurasi koneksi database (default pengaturan XAMPP)
// Sesuaikan jika XAMPP kamu memakai user/password berbeda.
// =========================================================

$DB_HOST = "localhost";
$DB_NAME = "coffeezen_db";
$DB_USER = "root";
$DB_PASS = "";

try {
    $pdo = new PDO(
        "mysql:host={$DB_HOST};dbname={$DB_NAME};charset=utf8mb4",
        $DB_USER,
        $DB_PASS,
        [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]
    );
} catch (PDOException $e) {
    http_response_code(500);
    header("Content-Type: application/json");
    echo json_encode([
        "success" => false,
        "message" => "Koneksi database gagal. Pastikan MySQL di XAMPP aktif dan database 'coffeezen_db' sudah diimpor.",
        "error" => $e->getMessage(),
    ]);
    exit;
}
