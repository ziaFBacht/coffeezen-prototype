<?php
// Ambil token dari header "Authorization: Bearer <token>"
function get_bearer_token() {
    $headers = function_exists('getallheaders') ? getallheaders() : [];
    $authHeader = $headers['Authorization'] ?? $headers['authorization'] ?? ($_SERVER['HTTP_AUTHORIZATION'] ?? '');

    if (preg_match('/Bearer\s(\S+)/', $authHeader, $matches)) {
        return $matches[1];
    }
    return null;
}

// Cari user berdasarkan token. Kembalikan null jika tidak valid.
function authenticate_user($pdo) {
    $token = get_bearer_token();
    if (!$token) return null;

    $stmt = $pdo->prepare("SELECT * FROM users WHERE token = ? LIMIT 1");
    $stmt->execute([$token]);
    $user = $stmt->fetch();

    return $user ?: null;
}

// Hentikan request dengan respons error terstandar
function respond_error($message, $code = 400) {
    http_response_code($code);
    echo json_encode(["success" => false, "message" => $message]);
    exit;
}

function respond_success($data = [], $extra = []) {
    echo json_encode(array_merge(["success" => true, "data" => $data], $extra));
    exit;
}

// Format user row jadi bentuk aman untuk dikirim ke frontend (tanpa password_hash)
function format_user($user) {
    return [
        "id" => (int)$user["id"],
        "name" => $user["name"],
        "email" => $user["email"],
        "phone" => $user["phone"],
        "tier" => $user["tier"],
        "points" => (int)$user["points"],
        "nextTier" => (int)$user["next_tier"],
        "preferences" => array_filter(explode(",", $user["preferences"])),
        "token" => $user["token"],
    ];
}
