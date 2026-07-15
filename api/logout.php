<?php
require "cors.php";
require "config.php";
require "helpers.php";

$user = authenticate_user($pdo);
if ($user) {
    $stmt = $pdo->prepare("UPDATE users SET token = NULL WHERE id = ?");
    $stmt->execute([$user["id"]]);
}

respond_success([], ["message" => "Berhasil keluar."]);
