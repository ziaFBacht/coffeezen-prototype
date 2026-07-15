import React, { useState } from "react";
import { Coffee, Mail, ShieldCheck, AlertCircle, Loader2 } from "lucide-react";
import { C, displayFont, bodyFont } from "../constants/theme";
import { useAuth } from "../context/AuthContext";

export default function LoginPage({ goApp, goLanding, goRegister }) {
  const { login } = useAuth();
  const [email, setEmail] = useState("faizbachtiar@mail.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (!email || !password) {
      setError("Email dan kata sandi wajib diisi.");
      return;
    }
    setLoading(true);
    try {
      await login(email, password);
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
            "Cari meja kosong<br />sekarang jauh lebih mudah."
          </h2>
          <p className="text-sm" style={{ color: C.latte }}>— Pengguna aktif CoffeeZen di Semarang</p>
        </div>
        <div className="text-xs px-4 py-3 rounded-xl" style={{ background: "rgba(255,255,255,0.08)", color: C.latte }}>
          Akun demo: <strong>faizbachtiar@mail.com</strong> / <strong>coffeezen123</strong>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-8">
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <div className="md:hidden flex items-center gap-2 mb-8 justify-center">
            <Coffee color={C.coffeeDeep} size={24} />
            <span className="text-lg font-extrabold" style={{ ...displayFont, color: C.ink }}>CoffeeZen</span>
          </div>
          <h1 className="text-2xl font-black mb-1" style={{ ...displayFont, color: C.ink }}>Selamat datang kembali</h1>
          <p className="text-sm mb-8" style={{ color: C.coffee }}>Masuk untuk lanjut memesan mejamu.</p>

          {error && (
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4 text-xs font-semibold" style={{ background: C.dangerBg, color: C.danger }}>
              <AlertCircle size={15} /> {error}
            </div>
          )}

          <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Email</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
            <Mail size={16} color={C.coffee} />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="flex-1 outline-none text-sm bg-transparent"
              style={{ color: C.ink }}
              placeholder="nama@email.com"
            />
          </div>

          <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Kata Sandi</label>
          <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-2" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
            <ShieldCheck size={16} color={C.coffee} />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="flex-1 outline-none text-sm bg-transparent"
              style={{ color: C.ink }}
              placeholder="••••••••"
            />
          </div>
          <div className="flex justify-end mb-6">
            <span className="text-xs font-semibold cursor-pointer" style={{ color: C.caramel }}>Lupa kata sandi?</span>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl text-sm font-bold text-white mb-4 hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-60"
            style={{ background: C.coffeeDeep }}
          >
            {loading && <Loader2 size={16} className="animate-spin" />}
            {loading ? "Memproses..." : "Masuk"}
          </button>
          <p className="text-xs text-center" style={{ color: C.coffee }}>
            Belum punya akun?{" "}
            <span onClick={goRegister} className="font-bold cursor-pointer" style={{ color: C.caramel }}>Daftar sekarang</span>
          </p>
          <p className="text-[11px] text-center mt-6" style={{ color: C.latteDeep }}>
            Login terhubung ke database MySQL melalui API PHP (XAMPP).
          </p>
        </form>
      </div>
    </div>
  );
}
