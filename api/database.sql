-- =========================================================
-- CoffeeZen Database Schema + Dummy Data
-- Import file ini lewat phpMyAdmin (XAMPP) atau:
--   mysql -u root -p < database.sql
-- =========================================================

CREATE DATABASE IF NOT EXISTS coffeezen_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE coffeezen_db;

SET NAMES utf8mb4;

-- ---------------------------------------------------------
-- USERS
-- ---------------------------------------------------------
DROP TABLE IF EXISTS users;
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  phone VARCHAR(30) DEFAULT NULL,
  tier VARCHAR(50) DEFAULT 'Bronze Member',
  points INT DEFAULT 0,
  next_tier INT DEFAULT 500,
  preferences VARCHAR(255) DEFAULT 'Kopi,Snack & Dessert',
  token VARCHAR(64) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Akun demo, password: coffeezen123
-- Hash dihasilkan dengan password_hash('coffeezen123', PASSWORD_DEFAULT)
INSERT INTO users (name, email, password_hash, phone, tier, points, next_tier, preferences) VALUES
('Faiz Bachtiar', 'faizbachtiar@mail.com', '$2y$10$BOUHY73DpQImoHJbGShmtOCFXGd4SIZ6OoPoLoGoRLo.BbuE7XPQ2', '+62 123-456-7890', 'Gold Member', 640, 1000, 'Kopi,Snack & Dessert');

-- ---------------------------------------------------------
-- CAFES
-- ---------------------------------------------------------
DROP TABLE IF EXISTS cafes;
CREATE TABLE cafes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  area VARCHAR(150) NOT NULL,
  rating DECIMAL(2,1) NOT NULL,
  reviews INT NOT NULL,
  price_range VARCHAR(50) NOT NULL,
  tags VARCHAR(255) NOT NULL,          -- dipisah koma, contoh: "Wi-Fi Kencang,Outdoor,Live Music"
  seats_available INT NOT NULL,
  seats_total INT NOT NULL,
  hours VARCHAR(50) NOT NULL,
  distance VARCHAR(20) NOT NULL,
  hue VARCHAR(255) NOT NULL,           -- CSS gradient untuk placeholder visual
  description TEXT,
  reservation_fee INT NOT NULL DEFAULT 5000
) ENGINE=InnoDB;

INSERT INTO cafes (name, area, rating, reviews, price_range, tags, seats_available, seats_total, hours, distance, hue, description, reservation_fee) VALUES
('Kopi Senja', 'Simpang Lima, Semarang', 4.8, 214, 'Rp15rb – 45rb', 'Wi-Fi Kencang,Outdoor,Live Music', 12, 40, '07.00 – 22.00', '1.2 km', 'linear-gradient(135deg,#8A5A3C,#3F2A1D)', 'Kafe santai dengan konsep taman terbuka, cocok untuk nongkrong sore sambil dengar musik akustik.', 5000),
('Ruang Seduh', 'Tembalang, Semarang', 4.6, 178, 'Rp12rb – 38rb', 'Wi-Fi Kencang,Meeting Room,24 Jam', 5, 30, '24 Jam', '3.4 km', 'linear-gradient(135deg,#6F4831,#2A1B12)', 'Tempat favorit mahasiswa untuk mengerjakan tugas, tersedia colokan di tiap meja dan ruang meeting kecil.', 7000),
('Bilik Kopi', 'Banyumanik, Semarang', 4.7, 132, 'Rp18rb – 50rb', 'Indoor Nyaman,Pet Friendly,Instagramable', 18, 45, '08.00 – 23.00', '5.1 km', 'linear-gradient(135deg,#C08552,#6F4831)', 'Desain interior minimalis dengan banyak spot foto, ramah untuk bawa hewan peliharaan.', 6000),
('Fjord Coffee House', 'Candisari, Semarang', 4.9, 301, 'Rp20rb – 55rb', 'Specialty Coffee,Quiet Zone,Wi-Fi Kencang', 3, 25, '07.00 – 21.00', '2.8 km', 'linear-gradient(135deg,#4A3020,#1F140D)', 'Spesialis single-origin coffee dengan area kerja tenang, favorit para remote worker.', 9000),
('Teras Aroma', 'Pleburan, Semarang', 4.5, 96, 'Rp10rb – 35rb', 'Outdoor,Budget Friendly,Live Music', 22, 40, '09.00 – 22.00', '4.0 km', 'linear-gradient(135deg,#9C6B41,#4A3020)', 'Harga bersahabat untuk kantong mahasiswa, sering ada penampilan musisi lokal tiap akhir pekan.', 4000),
('Kayu & Kopi', 'Gajahmungkur, Semarang', 4.7, 145, 'Rp16rb – 48rb', 'Meeting Room,Indoor Nyaman,Instagramable', 9, 32, '08.00 – 22.00', '3.7 km', 'linear-gradient(135deg,#7A5136,#2E1D12)', 'Nuansa kayu hangat dengan ruang privat untuk meeting kecil, populer di kalangan pekerja kantoran.', 7500);

-- ---------------------------------------------------------
-- MENU (kategori + item, berlaku umum untuk semua cafe)
-- ---------------------------------------------------------
DROP TABLE IF EXISTS menu_items;
CREATE TABLE menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category VARCHAR(50) NOT NULL,
  name VARCHAR(100) NOT NULL,
  price INT NOT NULL,
  description VARCHAR(255)
) ENGINE=InnoDB;

INSERT INTO menu_items (category, name, price, description) VALUES
('Kopi', 'Espresso', 18000, 'Single shot espresso, pahit & pekat.'),
('Kopi', 'Cappuccino', 25000, 'Espresso, susu steamed, foam lembut.'),
('Kopi', 'Kopi Susu Gula Aren', 22000, 'Signature, manis karamel gula aren.'),
('Kopi', 'Americano', 20000, 'Espresso dengan air panas, ringan.'),
('Non-Kopi', 'Matcha Latte', 27000, 'Matcha premium dengan susu segar.'),
('Non-Kopi', 'Chocolate Blend', 26000, 'Cokelat Belgia, creamy & kaya rasa.'),
('Non-Kopi', 'Taro Latte', 27000, 'Rasa taro lembut, cocok untuk pecinta manis.'),
('Makanan Berat', 'Nasi Goreng CoffeeZen', 32000, 'Nasi goreng rempah dengan telur mata sapi.'),
('Makanan Berat', 'Chicken Katsu Rice', 35000, 'Ayam katsu crispy, saus katsu rumahan.'),
('Makanan Berat', 'Spaghetti Aglio Olio', 30000, 'Pasta olive oil, bawang putih & cabai kering.'),
('Snack & Dessert', 'French Fries', 18000, 'Kentang goreng renyah, saus pilihan.'),
('Snack & Dessert', 'Croffle Signature', 24000, 'Croissant-waffle dengan es krim vanila.'),
('Snack & Dessert', 'Banana Split Waffle', 26000, 'Waffle pisang karamel dengan topping kacang.');

-- ---------------------------------------------------------
-- RESERVATIONS
-- ---------------------------------------------------------
DROP TABLE IF EXISTS reservations;
CREATE TABLE reservations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  code VARCHAR(20) NOT NULL UNIQUE,
  user_id INT NOT NULL,
  cafe_id INT NOT NULL,
  cafe_name VARCHAR(100) NOT NULL,
  area VARCHAR(150) NOT NULL,
  reservation_date VARCHAR(20) NOT NULL,   -- disimpan sebagai teks terformat, contoh "05 Jul 2026"
  reservation_time VARCHAR(10) NOT NULL,
  guests INT NOT NULL,
  table_type VARCHAR(50) NOT NULL,
  status ENUM('Akan Datang','Selesai','Dibatalkan') NOT NULL DEFAULT 'Akan Datang',
  payment_method VARCHAR(50) NOT NULL,
  fee INT NOT NULL,
  note VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (cafe_id) REFERENCES cafes(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Riwayat dummy untuk akun demo (user_id = 1)
INSERT INTO reservations (code, user_id, cafe_id, cafe_name, area, reservation_date, reservation_time, guests, table_type, status, payment_method, fee) VALUES
('CZ-88213', 1, 1, 'Kopi Senja', 'Simpang Lima', '05 Jul 2026', '16.00', 2, 'Outdoor', 'Akan Datang', 'QRIS', 5000),
('CZ-88109', 1, 4, 'Fjord Coffee House', 'Candisari', '28 Jun 2026', '10.30', 1, 'Quiet Zone', 'Selesai', 'E-Wallet (OVO/DANA/GoPay)', 9000),
('CZ-87990', 1, 2, 'Ruang Seduh', 'Tembalang', '20 Jun 2026', '19.00', 4, 'Meeting Room', 'Selesai', 'Kartu Debit/Kredit', 7000),
('CZ-87844', 1, 3, 'Bilik Kopi', 'Banyumanik', '14 Jun 2026', '13.00', 3, 'Indoor', 'Dibatalkan', 'QRIS', 6000),
('CZ-87701', 1, 6, 'Kayu & Kopi', 'Gajahmungkur', '02 Jun 2026', '15.30', 2, 'Indoor', 'Selesai', 'Bayar di Tempat', 7500);
