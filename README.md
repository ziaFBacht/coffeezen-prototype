# CoffeeZen — Prototype Aplikasi Reservasi Cafe

Prototype frontend (React + Vite + Tailwind CSS) untuk aplikasi reservasi cafe CoffeeZen.
Seluruh data (cafe, menu, reservasi, profil) adalah data dummy — tidak ada backend, database, atau autentikasi sungguhan.

## Cara Menjalankan

```bash
npm install
npm run dev
```

Lalu buka `http://localhost:5173` di browser.

## Build untuk Produksi

```bash
npm run build
npm run preview
```

## Struktur Folder

```
coffeezen/
├── index.html
├── package.json
├── tailwind.config.js
├── postcss.config.js
├── vite.config.js
└── src/
    ├── main.jsx            # entry point React
    ├── App.jsx             # routing antar halaman (state-based)
    ├── index.css           # Tailwind + font + animasi
    ├── constants/
    │   ├── theme.js         # palet warna & font
    │   └── tagIcons.js      # mapping tag fasilitas → ikon
    ├── utils/
    │   └── format.js        # helper format Rupiah
    ├── data/
    │   ├── cafes.js          # data dummy cafe
    │   ├── menu.js           # data dummy menu makanan/minuman
    │   ├── reservations.js   # data dummy riwayat reservasi
    │   └── user.js           # data dummy profil pengguna
    ├── components/
    │   ├── Badge.jsx
    │   ├── CafePhoto.jsx
    │   ├── StarRating.jsx
    │   ├── TicketCard.jsx    # kartu reservasi bergaya tiket kopi
    │   ├── Sidebar.jsx
    │   ├── Topbar.jsx
    │   └── ConfirmModal.jsx
    └── pages/
        ├── LandingPage.jsx
        ├── LoginPage.jsx
        ├── Dashboard.jsx
        ├── CafeList.jsx
        ├── CafeDetail.jsx     # tab Info & Meja / Menu / Reservasi
        ├── History.jsx
        └── Profile.jsx
```

## Fitur

- Landing Page
- Login (UI saja, tanpa autentikasi)
- Dashboard
- Daftar Cafe (pencarian + filter)
- Detail Cafe
- Reservasi Meja
- Menu Makanan & Minuman
- Riwayat Reservasi
- Profil
