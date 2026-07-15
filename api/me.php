<?php
require "cors.php";
require "config.php";
require "helpers.php";

$user = authenticate_user($pdo);
if (!$user) {
    respond_error("Sesi tidak valid. Silakan masuk kembali.", 401);
}

respond_success(format_user($user));
