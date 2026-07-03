import React from "react";
import { Coffee, Home, List, User, LogOut, X, ReceiptText } from "lucide-react";
import { C, displayFont } from "../constants/theme";

const NAV_ITEMS = [
  { key: "dashboard", label: "Dashboard", icon: Home },
  { key: "cafelist", label: "Daftar Cafe", icon: List },
  { key: "history", label: "Riwayat Reservasi", icon: ReceiptText },
  { key: "profile", label: "Profil", icon: User },
];

export default function Sidebar({ active, setPage, mobileOpen, setMobileOpen, goLanding }) {
  const content = (
    <div className="h-full flex flex-col justify-between py-6" style={{ background: C.coffeeDeep }}>
      <div>
        <div className="flex items-center justify-between px-5 mb-8">
          <div className="flex items-center gap-2">
            <Coffee color="#fff" size={22} />
            <span className="text-lg font-extrabold text-white" style={{ ...displayFont }}>CoffeeZen</span>
          </div>
          <button className="md:hidden text-white" onClick={() => setMobileOpen(false)}><X size={20} /></button>
        </div>
        <nav className="flex flex-col gap-1 px-3">
          {NAV_ITEMS.map((item) => {
            const isActive = active === item.key;
            return (
              <button
                key={item.key}
                onClick={() => { setPage(item.key); setMobileOpen(false); }}
                className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold transition"
                style={{
                  background: isActive ? C.caramel : "transparent",
                  color: isActive ? C.coffeeDark : C.latte,
                }}
              >
                <item.icon size={18} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>
      <div className="px-3">
        <button
          onClick={goLanding}
          className="flex items-center gap-3 px-3.5 py-3 rounded-xl text-sm font-semibold w-full"
          style={{ color: C.latte }}
        >
          <LogOut size={18} /> Keluar
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden md:block w-64 shrink-0 h-screen sticky top-0">{content}</aside>
      {mobileOpen && (
        <div className="fixed inset-0 z-40 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 w-64 h-full">{content}</aside>
        </div>
      )}
    </>
  );
}
