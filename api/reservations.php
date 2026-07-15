<?php
require "cors.php";
require "config.php";
require "helpers.php";

$user = authenticate_user($pdo);
if (!$user) {
    respond_error("Sesi tidak valid. Silakan masuk kembali.", 401);
}

function format_reservation($row) {
    return [
        "id" => $row["code"],
        "cafe" => $row["cafe_name"],
        "area" => $row["area"],
        "date" => $row["reservation_date"],
        "time" => $row["reservation_time"],
        "guests" => (int)$row["guests"],
        "table" => $row["table_type"],
        "status" => $row["status"],
        "payment" => $row["payment_method"],
        "fee" => (int)$row["fee"],
    ];
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $stmt = $pdo->prepare("SELECT * FROM reservations WHERE user_id = ? ORDER BY created_at DESC, id DESC");
    $stmt->execute([$user["id"]]);
    $rows = $stmt->fetchAll();

    respond_success(array_map("format_reservation", $rows));
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $body = json_decode(file_get_contents("php://input"), true);

    $cafeId = $body["cafeId"] ?? null;
    $date = trim($body["date"] ?? "");        // sudah diformat di frontend, contoh "05 Jul 2026"
    $time = trim($body["time"] ?? "");
    $guests = (int)($body["guests"] ?? 0);
    $table = trim($body["table"] ?? "");
    $payment = trim($body["payment"] ?? "");
    $note = trim($body["note"] ?? "");

    if (!$cafeId || $date === "" || $time === "" || $guests < 1 || $table === "" || $payment === "") {
        respond_error("Data reservasi tidak lengkap.");
    }

    $stmt = $pdo->prepare("SELECT * FROM cafes WHERE id = ?");
    $stmt->execute([$cafeId]);
    $cafe = $stmt->fetch();
    if (!$cafe) respond_error("Cafe tidak ditemukan.", 404);

    $code = "CZ-" . random_int(80000, 89999);

    $stmt = $pdo->prepare(
        "INSERT INTO reservations
         (code, user_id, cafe_id, cafe_name, area, reservation_date, reservation_time, guests, table_type, status, payment_method, fee, note)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'Akan Datang', ?, ?, ?)"
    );
    $stmt->execute([
        $code, $user["id"], $cafe["id"], $cafe["name"], $cafe["area"],
        $date, $time, $guests, $table, $payment, $cafe["reservation_fee"], $note,
    ]);

    // Tambahkan poin loyalti setiap reservasi berhasil (dummy logic: +10 poin)
    $stmt = $pdo->prepare("UPDATE users SET points = points + 10 WHERE id = ?");
    $stmt->execute([$user["id"]]);

    $stmt = $pdo->prepare("SELECT * FROM reservations WHERE code = ?");
    $stmt->execute([$code]);
    $row = $stmt->fetch();

    respond_success(format_reservation($row), ["message" => "Reservasi berhasil dibuat."]);
}

respond_error("Method tidak diizinkan.", 405);
