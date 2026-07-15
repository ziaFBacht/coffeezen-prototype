<?php
// Izinkan akses dari origin manapun di localhost (Vite kadang pindah port
// otomatis ke 5174, 5175, dst kalau 5173 sedang dipakai). Karena API ini
// memakai token lewat header Authorization (bukan cookie), wildcard aman dipakai.
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization");
header("Content-Type: application/json; charset=utf-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(204);
    exit;
}
