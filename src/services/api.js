import { API_BASE_URL } from "../config";

async function handleResponse(res) {
  let json;
  try {
    json = await res.json();
  } catch {
    throw new Error("Respons server tidak valid. Pastikan API PHP & MySQL aktif di XAMPP.");
  }
  if (!res.ok || !json.success) {
    throw new Error(json.message || "Terjadi kesalahan pada server.");
  }
  return json;
}

function authHeaders(token) {
  return token ? { Authorization: `Bearer ${token}` } : {};
}

// ---------- Auth ----------
export async function registerUser({ name, email, password, phone }) {
  const res = await fetch(`${API_BASE_URL}/register.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password, phone }),
  });
  return handleResponse(res);
}

export async function loginUser({ email, password }) {
  const res = await fetch(`${API_BASE_URL}/login.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  return handleResponse(res);
}

export async function fetchMe(token) {
  const res = await fetch(`${API_BASE_URL}/me.php`, {
    headers: authHeaders(token),
  });
  return handleResponse(res);
}

export async function logoutUser(token) {
  const res = await fetch(`${API_BASE_URL}/logout.php`, {
    method: "POST",
    headers: authHeaders(token),
  });
  return handleResponse(res);
}

// ---------- Cafes & Menu (publik, tidak perlu login) ----------
export async function fetchCafes() {
  const res = await fetch(`${API_BASE_URL}/cafes.php`);
  return handleResponse(res);
}

export async function fetchCafeDetail(id) {
  const res = await fetch(`${API_BASE_URL}/cafes.php?id=${id}`);
  return handleResponse(res);
}

export async function fetchMenu() {
  const res = await fetch(`${API_BASE_URL}/menu.php`);
  return handleResponse(res);
}

// ---------- Reservations (perlu login) ----------
export async function fetchReservations(token) {
  const res = await fetch(`${API_BASE_URL}/reservations.php`, {
    headers: authHeaders(token),
  });
  return handleResponse(res);
}

export async function createReservation(token, payload) {
  const res = await fetch(`${API_BASE_URL}/reservations.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json", ...authHeaders(token) },
    body: JSON.stringify(payload),
  });
  return handleResponse(res);
}
