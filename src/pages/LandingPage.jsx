import React, { useEffect, useState } from "react";
import { Coffee, Sparkles, ArrowRight, ChevronRight, Calendar, Award } from "lucide-react";
import { C, displayFont, bodyFont } from "../constants/theme";
import { fetchCafes } from "../services/api";
import CafePhoto from "../components/CafePhoto";
import StarRating from "../components/StarRating";

export default function LandingPage({ goLogin }) {
  const [cafes, setCafes] = useState([]);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    fetchCafes()
      .then((res) => setCafes(res.data))
      .catch((err) => setLoadError(err.message));
  }, []);

  return (
    <div style={{ background: C.cream, minHeight: "100vh", ...bodyFont }}>
      {/* Nav */}
      <nav className="flex items-center justify-between px-6 md:px-14 py-5">
        <div className="flex items-center gap-2">
          <Coffee color={C.coffeeDeep} size={26} />
          <span className="text-xl font-extrabold" style={{ ...displayFont, color: C.ink }}>CoffeeZen</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-semibold" style={{ color: C.coffeeDeep }}>
          <a href="#fitur" className="hover:opacity-70">Fitur</a>
          <a href="#cafe" className="hover:opacity-70">Cafe Partner</a>
          <a href="#cara" className="hover:opacity-70">Cara Kerja</a>
        </div>
        <button
          onClick={goLogin}
          className="px-5 py-2.5 rounded-full text-sm font-bold text-white shadow-sm hover:opacity-90 transition"
          style={{ background: C.coffeeDeep }}
        >
          Masuk
        </button>
      </nav>

      {/* Hero */}
      <section className="px-6 md:px-14 pt-8 md:pt-14 pb-16 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-6" style={{ background: C.latte }}>
            <Sparkles size={14} color={C.coffee} />
            <span className="text-xs font-bold" style={{ color: C.coffeeDeep }}>Reservasi cafe tanpa antre</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black leading-[1.05] mb-6" style={{ ...displayFont, color: C.ink }}>
            Nongkrong santai,<br /> mejamu <span style={{ color: C.caramel }}>sudah menunggu.</span>
          </h1>
          <p className="text-base md:text-lg mb-8 max-w-md" style={{ color: C.coffeeDeep }}>
            CoffeeZen membantumu cari cafe, cek ketersediaan kursi, dan pesan meja favorit hanya dalam beberapa ketukan.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={goLogin}
              className="px-6 py-3.5 rounded-full text-sm font-bold text-white flex items-center gap-2 shadow-md hover:opacity-90 transition"
              style={{ background: C.coffeeDeep }}
            >
              Mulai Reservasi <ArrowRight size={16} />
            </button>
            <a href="#cafe" className="px-6 py-3.5 rounded-full text-sm font-bold border-2 flex items-center gap-2 hover:bg-white/50 transition" style={{ borderColor: C.coffeeDeep, color: C.coffeeDeep }}>
              Lihat Cafe Partner
            </a>
          </div>
          <div className="flex items-center gap-8 mt-10">
            <div>
              <p className="text-2xl font-black" style={{ ...displayFont, color: C.ink }}>120+</p>
              <p className="text-xs" style={{ color: C.coffee }}>Cafe Partner</p>
            </div>
            <div className="w-px h-8" style={{ background: C.latteDeep }} />
            <div>
              <p className="text-2xl font-black" style={{ ...displayFont, color: C.ink }}>35rb+</p>
              <p className="text-xs" style={{ color: C.coffee }}>Reservasi Sukses</p>
            </div>
            <div className="w-px h-8" style={{ background: C.latteDeep }} />
            <div>
              <p className="text-2xl font-black" style={{ ...displayFont, color: C.ink }}>4.8/5</p>
              <p className="text-xs" style={{ color: C.coffee }}>Rating Pengguna</p>
            </div>
          </div>
        </div>

        {/* Signature hero visual */}
        <div className="relative h-[420px] hidden md:block">
          <div className="absolute right-10 top-0 w-28 h-36 rounded-t-full" style={{ background: C.coffeeDeep }} />
          <div className="absolute right-[62px] top-[-6px] w-2 h-8 rounded-full opacity-60 steam-a" style={{ background: C.coffeeDeep }} />
          <div className="absolute right-[86px] top-[-10px] w-2 h-10 rounded-full opacity-60 steam-b" style={{ background: C.coffeeDeep }} />

          {cafes.slice(0, 3).map((cf, i) => (
            <div
              key={cf.id}
              className="absolute rounded-2xl shadow-xl p-4 w-64"
              style={{
                background: C.card,
                left: i * 28,
                top: 90 + i * 60,
                transform: `rotate(${(i - 1) * 5}deg)`,
                border: `1px solid ${C.latteDeep}`,
              }}
            >
              <div className="flex items-center gap-3">
                <CafePhoto hue={cf.hue} className="w-14 h-14 rounded-xl shrink-0" />
                <div>
                  <p className="font-bold text-sm" style={{ ...displayFont, color: C.ink }}>{cf.name}</p>
                  <p className="text-xs" style={{ color: C.coffee }}>{cf.area}</p>
                  <StarRating rating={cf.rating} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="fitur" className="px-6 md:px-14 py-16" style={{ background: C.latte }}>
        <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: C.caramel }}>Kenapa CoffeeZen</p>
        <h2 className="text-3xl md:text-4xl font-black mb-10 max-w-lg" style={{ ...displayFont, color: C.ink }}>
          Semua yang kamu butuh untuk nongkrong tenang.
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { icon: Calendar, title: "Reservasi Instan", desc: "Pilih tanggal, jam, dan jenis meja secara real-time tanpa perlu telepon cafe." },
            { icon: Coffee, title: "Rekomendasi Menu", desc: "Dapatkan saran menu sesuai preferensi rasa dan riwayat pesananmu." },
            { icon: Award, title: "Loyalty & Promo", desc: "Kumpulkan poin dari setiap kunjungan dan tukar dengan voucher menarik." },
          ].map((f, i) => (
            <div key={i} className="p-6 rounded-2xl" style={{ background: C.card }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: C.coffeeDeep }}>
                <f.icon size={20} color="#fff" />
              </div>
              <h3 className="font-bold text-lg mb-2" style={{ ...displayFont, color: C.ink }}>{f.title}</h3>
              <p className="text-sm" style={{ color: C.coffeeDeep }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Cafe preview */}
      <section id="cafe" className="px-6 md:px-14 py-16">
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest mb-2" style={{ color: C.caramel }}>Pilihan Populer</p>
            <h2 className="text-3xl font-black" style={{ ...displayFont, color: C.ink }}>Cafe favorit minggu ini</h2>
          </div>
          <button onClick={goLogin} className="hidden md:flex items-center gap-1 text-sm font-bold" style={{ color: C.coffeeDeep }}>
            Lihat semua <ChevronRight size={16} />
          </button>
        </div>

        {loadError && (
          <p className="text-sm mb-6" style={{ color: C.danger }}>
            Tidak bisa memuat data cafe: {loadError}. Pastikan Apache & MySQL di XAMPP aktif.
          </p>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {cafes.slice(0, 3).map((cf) => (
            <div key={cf.id} className="rounded-2xl overflow-hidden shadow-sm" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
              <CafePhoto hue={cf.hue} className="h-36 w-full" />
              <div className="p-4">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-bold" style={{ ...displayFont, color: C.ink }}>{cf.name}</h3>
                  <StarRating rating={cf.rating} />
                </div>
                <p className="text-xs mb-3 flex items-center gap-1" style={{ color: C.coffee }}>{cf.area}</p>
                <button onClick={goLogin} className="w-full py-2 rounded-full text-xs font-bold" style={{ background: C.latte, color: C.coffeeDeep }}>
                  Reservasi Sekarang
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA footer */}
      <section id="cara" className="px-6 md:px-14 py-16 text-center" style={{ background: C.coffeeDeep }}>
        <h2 className="text-3xl md:text-4xl font-black text-white mb-4" style={{ ...displayFont }}>Meja favoritmu menunggu.</h2>
        <p className="text-sm mb-8" style={{ color: C.latte }}>Daftar gratis, reservasi dalam hitungan menit.</p>
        <button onClick={goLogin} className="px-8 py-3.5 rounded-full text-sm font-bold" style={{ background: C.cream, color: C.coffeeDeep }}>
          Masuk ke CoffeeZen
        </button>
      </section>

      <footer className="px-6 md:px-14 py-6 flex items-center justify-between text-xs" style={{ background: C.coffeeDark, color: C.latteDeep }}>
        <span>© 2026 CoffeeZen. Data cafe & reservasi tersimpan di MySQL.</span>
        <span className="flex items-center gap-1"><Coffee size={12} /> Dibuat dengan React, Tailwind & PHP</span>
      </footer>
    </div>
  );
}
