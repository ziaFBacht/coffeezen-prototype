<?php
require "cors.php";
require "config.php";
require "helpers.php";

if ($_SERVER['REQUEST_METHOD'] !== 'GET') {
    respond_error("Method tidak diizinkan.", 405);
}

$stmt = $pdo->query("SELECT * FROM menu_items ORDER BY category, id ASC");
$rows = $stmt->fetchAll();

// Kelompokkan berdasarkan kategori: { "Kopi": [...], "Non-Kopi": [...] }
$grouped = [];
foreach ($rows as $row) {
    $cat = $row["category"];
    if (!isset($grouped[$cat])) $grouped[$cat] = [];
    $grouped[$cat][] = [
        "name" => $row["name"],
        "price" => (int)$row["price"],
        "desc" => $row["description"],
    ];
}

respond_success($grouped);
