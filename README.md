# CoffeeZen — Aplikasi Reservasi Cafe (Frontend + Backend PHP/MySQL)

Prototype ini sekarang punya backend nyata: **React (Vite + Tailwind)** di frontend,
**PHP + MySQL (lewat XAMPP)** di backend. Registrasi & login sudah fungsional —
data user, cafe, menu, dan reservasi semuanya tersimpan di database MySQL,
tidak lagi hardcode di file JS.

## Struktur Folder

```
coffeezen/
├── api/                     ← BACKEND PHP (letakkan di htdocs XAMPP)
│   ├── database.sql          # skema + data awal (import lewat phpMyAdmin)
│   ├── config.php            # koneksi ke MySQL
│   ├── cors.php               # header CORS untuk semua endpoint
│   ├── helpers.php            # helper autentikasi token
│   ├── register.php           # POST → daftar akun baru
│   ├── login.php               # POST → masuk, dapat token
│   ├── logout.php              # POST → hapus token
│   ├── me.php                   # GET  → profil user dari token (auto-login)
│   ├── cafes.php                 # GET  → daftar cafe / detail satu cafe
│   ├── menu.php                   # GET  → menu makanan & minuman
│   └── reservations.php            # GET/POST → riwayat & buat reservasi baru
│
└── src/                      ← FRONTEND React
    ├── config.js               # alamat API backend
    ├── services/api.js          # semua pemanggilan fetch ke backend
    ├── context/AuthContext.jsx   # state login (token, user, register, logout)
    ├── pages/LoginPage.jsx         # form login fungsional
    ├── pages/RegisterPage.jsx       # form registrasi fungsional (baru)
    └── ...halaman lain sudah fetch data dari API, bukan dummy JS lagi
```

## Langkah Setup (XAMPP)

### 1. Siapkan Database
1. Jalankan **Apache** dan **MySQL** dari XAMPP Control Panel.
2. Buka `http://localhost/phpmyadmin`.
3. Klik tab **Import**, pilih file `api/database.sql`, lalu klik **Go**.
   Ini akan membuat database `coffeezen_db` beserta tabel `users`, `cafes`,
   `menu_items`, `reservations` — lengkap dengan data awal (6 cafe, 13 menu,
   1 akun demo + 5 riwayat reservasi dummy).

   Akun demo untuk uji coba:
   **Email:** `faizbachtiar@mail.com` **Password:** `coffeezen123`

### 2. Pasang Backend PHP
1. Salin seluruh folder `api/` ke dalam folder `htdocs` XAMPP.
2. Pastikan bisa diakses lewat browser: buka `http://localhost/apo/cafes.php`
   — kalau muncul JSON daftar cafe, backend sudah jalan.
3. Jika XAMPP kamu pakai password untuk user `root` MySQL, ubah `$DB_PASS`
   di `api/config.php`.

### 3. Jalankan Frontend
```bash
npm install
npm run dev
```
Buka `http://localhost:5173`.

Jika folder `api` kamu taruh di path lain (bukan `coffeezen-api`), ubah
`API_BASE_URL` di `src/config.js` supaya sesuai.

> **Catatan CORS:** `api/cors.php` mengizinkan origin `http://localhost:5173`
> (port default Vite). Kalau Vite jalan di port lain, ubah juga di file itu.

## Fitur yang Sudah Fungsional

- **Registrasi** — form nyata, validasi email unik & password min. 6 karakter,
  password di-hash dengan `password_hash()`, langsung dapat token & masuk ke app.
- **Login** — verifikasi lewat `password_verify()`, token baru dibuat tiap login,
  disimpan di `localStorage` agar sesi bertahan saat refresh (auto-login).
- **Logout** — token dihapus dari database, sesi lokal dibersihkan.
- **Data cafe, menu, reservasi** — semua diambil dari MySQL lewat endpoint PHP,
  bukan lagi file JS statis.
- **Reservasi** — biaya beda tiap cafe, menu diurutkan sesuai preferensi user
  (kolom `preferences` di tabel `users`), metode pembayaran (UI saja, belum ada
  payment gateway sungguhan), dan setiap reservasi baru otomatis masuk ke
  Riwayat Reservasi + menambah poin loyalti user (+10 poin/reservasi).

## Troubleshooting: "Failed to fetch"

Error ini muncul kalau browser **sama sekali tidak bisa menghubungi API**
(beda dengan error dari PHP/MySQL, yang biasanya muncul sebagai pesan error
lain seperti "Email atau kata sandi salah"). Cek berurutan:

1. **Apache aktif?** Buka XAMPP Control Panel, pastikan Apache & MySQL statusnya
   hijau/Running.
2. **Folder `api` sudah di `htdocs`?** Buka langsung `http://localhost/coffeezen-api/cafes.php`
   di browser. Kalau muncul JSON daftar cafe → backend sudah benar. Kalau
   "Not Found" atau blank → cek lagi lokasi folder `api` di `htdocs`.
3. **Port Apache bukan 80?** Kadang XAMPP di Windows konflik dengan Skype/IIS
   dan Apache otomatis pindah ke port lain (mis. 8080). Cek di XAMPP Control
   Panel tombol "Config" → `httpd.conf`, atau lihat url yang muncul saat klik
   "Admin" di baris Apache. Kalau ternyata bukan port 80, ubah `API_BASE_URL`
   di `src/config.js` jadi `http://localhost:8080/coffeezen-api` (sesuaikan
   port-nya).
4. **`API_BASE_URL` cocok dengan nama folder?** Kalau kamu taruh folder `api`
   dengan nama lain (bukan `coffeezen-api`), sesuaikan `src/config.js`.
5. Buka DevTools browser (F12) → tab **Console**/**Network**, klik tombol
   Masuk lagi, lihat request ke `login.php` — pesan error di sana biasanya
   lebih spesifik (mis. `net::ERR_CONNECTION_REFUSED` = Apache belum jalan
   atau salah port).

## Yang Belum Ada (di luar cakupan prototype ini)

- Payment gateway asli (QRIS/e-wallet sungguhan) — saat ini cuma pilihan UI.
- Reset password / verifikasi email.
- Upload foto profil atau foto cafe asli (masih pakai placeholder gradien).

## Build untuk Produksi

```bash
npm run build
npm run preview
```
