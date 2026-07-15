<?php
require "cors.php";
require "config.php";
require "helpers.php";

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond_error("Method tidak diizinkan.", 405);
}

function format_cafe($row) {
    return [
        "id" => (int)$row["id"],
        "name" => $row["name"],
        "area" => $row["area"],
        "rating" => (float)$row["rating"],
        "reviews" => (int)$row["reviews"],
        "price" => $row["price_range"],
        "tags" => array_filter(explode(",", $row["tags"])),
        "seats" => [
            "available" => (int)$row["seats_available"],
            "total" => (int)$row["seats_total"],
        ],
        "hours" => $row["hours"],
        "distance" => $row["distance"],
        "hue" => $row["hue"],
        "desc" => $row["description"],
        "reservationFee" => (int)$row["reservation_fee"],
    ];
}

// GET /api/cafes.php?id=3  -> detail satu cafe
// GET /api/cafes.php       -> daftar semua cafe
if (isset($_GET["id"])) {
    $stmt = $pdo->prepare("SELECT * FROM cafes WHERE id = ?");
    $stmt->execute([$_GET["id"]]);
    $row = $stmt->fetch();

    if (!$row) respond_error("Cafe tidak ditemukan.", 404);

    respond_success(format_cafe($row));
} else {
    $stmt = $pdo->query("SELECT * FROM cafes ORDER BY id ASC");
    $rows = $stmt->fetchAll();

    respond_success(array_map("format_cafe", $rows));
}
