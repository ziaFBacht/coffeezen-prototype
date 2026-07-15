import React, { useState } from "react";
import { Coffee, Mail, ShieldCheck, User, Phone, AlertCircle, Loader2 } from "lucide-react";
import { C, displayFont, bodyFont } from "../constants/theme";
import { useAuth } from "../context/AuthContext";
import CafePhoto from "../components/CafePhoto";

const PREVIEW_HUES = [
  "linear-gradient(135deg,#8A5A3C,#3F2A1D)",
  "linear-gradient(135deg,#6F4831,#2A1B12)",
  "linear-gradient(135deg,#C08552,#6F4831)",
  "linear-gradient(135deg,#4A3020,#1F140D)",
];

export default function RegisterPage({ goApp, goLanding, goLogin }) {
  const { register } = useAuth();
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const update = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.name || !form.email || !form.password) {
      setError("Nama, email, dan kata sandi wajib diisi.");
      return;
    }
    if (form.password.length < 6) {
      setError("Kata sandi minimal 6 karakter.");
      return;
    }
    if (form.password !== form.confirm) {
      setError("Konfirmasi kata sandi tidak cocok.");
      return;
    }

    setLoading(true);
    try {
      await register({ name: form.name, email: form.email, password: form.password, phone: form.phone });
      goApp();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex" style={{ background: C.cream, ...bodyFont }}>
      <div className="hidden md:flex w-1/2 flex-col justify-between p-12" style={{ background: C.coffeeDeep }}>
        <button onClick={goLanding} className="flex items-center gap-2 text-white w-fit">
          <Coffee size={24} /> <span className="font-extrabold text-lg" style={{ ...displayFont }}>CoffeeZen</span>
        </button>
        <div>
          <h2 className="text-3xl font-black text-white mb-3 leading-tight" style={{ ...displayFont }}>
            Gabung sekarang,<br />reservasi meja jadi lebih cepat.
          </h2>
          <p className="text-sm" style={{ color: C.latte }}>Akun baru langsung tersimpan di database CoffeeZen.</p>
        </div>
        <div className="flex gap-4">
          {PREVIEW_HUES.map((hue, i) => (
            <CafePhoto key={i} hue={hue} className="w-14 h-14 rounded-xl" />
          ))}
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <div className="md:hidden flex items-center gap-2 mb-8 justify-center">
            <Coffee color={C.coffeeDeep} size={24} />
            <span className="text-lg font-extrabold" style={{ ...displayFont, color: C.ink }}>CoffeeZen</span>
          </div>
          <h1 className="text-2xl font-black mb-1" style={{ ...displayFont, color: C.ink }}>Buat akun baru</h1>
          <p className="text-sm mb-6" style={{ color: C.coffee }}>Isi datamu untuk mulai reservasi cafe favorit.</p>

          {error && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4 text-xs font-semibold" style={{ background: C.dangerBg, color: C.danger }}>
              <AlertCircle size={15} /> {error}
            </div>
          )}

          <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Nama Lengkap</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-3" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
            <User size={16} color={C.coffee} />
            <input value={form.name} onChange={update("name")} className="flex-1 outline-none text-sm bg-transparent" style={{ color: C.ink }} placeholder="Nama kamu" />
          </div>

          <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Email</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-3" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
            <Mail size={16} color={C.coffee} />
            <input type="email" value={form.email} onChange={update("email")} className="flex-1 outline-none text-sm bg-transparent" style={{ color: C.ink }} placeholder="nama@email.com" />
          </div>

          <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Nomor HP (opsional)</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-3" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
            <Phone size={16} color={C.coffee} />
            <input value={form.phone} onChange={update("phone")} className="flex-1 outline-none text-sm bg-transparent" style={{ color: C.ink }} placeholder="+62 812-xxxx-xxxx" />
          </div>

          <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Kata Sandi</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-3" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
            <ShieldCheck size={16} color={C.coffee} />
            <input type="password" value={form.password} onChange={update("password")} className="flex-1 outline-none text-sm bg-transparent" style={{ color: C.ink }} placeholder="Minimal 6 karakter" />
          </div>

          <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Konfirmasi Kata Sandi</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-6" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
            <ShieldCheck size={16} color={C.coffee} />
            <input type="password" value={form.confirm} onChange={update("confirm")} className="flex-1 outline-none text-sm bg-transparent" style={{ color: C.ink }} placeholder="Ulangi kata sandi" />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl text-sm font-bold text-white mb-4 hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ background: C.coffeeDeep }}
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Membuat akun..." : "Daftar"}
          </button>
          <p className="text-xs text-center" style={{ color: C.coffee }}>
            Sudah punya akun?{" "}
            <span onClick={goLogin} className="font-bold cursor-pointer" style={{ color: C.caramel }}>Masuk di sini</span>
          </p>
        </form>
      </div>
    </div>
  );
}
