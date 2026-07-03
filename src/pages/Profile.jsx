import React from "react";
import { User, CreditCard, Bell, Settings, Mail, Phone, ChevronRight } from "lucide-react";
import { C, displayFont } from "../constants/theme";
import { USER } from "../data/user";

const SETTINGS_ROWS = [
  { icon: User, label: "Ubah Profil" },
  { icon: CreditCard, label: "Metode Pembayaran" },
  { icon: Bell, label: "Notifikasi" },
  { icon: Settings, label: "Pengaturan Akun" },
];

export default function Profile() {
  const progress = Math.min(100, Math.round((USER.points / USER.nextTier) * 100));

  return (
    <div className="p-5 md:p-8 space-y-6 max-w-2xl">
      <div className="rounded-2xl p-6 flex items-center gap-5" style={{ background: C.coffeeDeep }}>
        <div className="w-16 h-16 rounded-full flex items-center justify-center text-xl font-black text-white shrink-0" style={{ background: C.caramel }}>
          FB
        </div>
        <div>
          <h2 className="text-xl font-black text-white" style={{ ...displayFont }}>{USER.name}</h2>
          <p className="text-xs" style={{ color: C.latte }}>{USER.email}</p>
          <span className="inline-block mt-2 px-3 py-1 rounded-full text-xs font-bold" style={{ background: C.caramelSoft, color: C.coffeeDark }}>
            {USER.tier}
          </span>
        </div>
      </div>

      <div className="rounded-2xl p-5" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
        <div className="flex items-center justify-between mb-2">
          <p className="text-sm font-bold" style={{ color: C.ink }}>Poin Loyalti</p>
          <p className="text-sm font-bold" style={{ color: C.caramel }}>{USER.points} / {USER.nextTier}</p>
        </div>
        <div className="w-full h-2.5 rounded-full mb-2" style={{ background: C.latte }}>
          <div className="h-2.5 rounded-full" style={{ width: `${progress}%`, background: C.caramel }} />
        </div>
        <p className="text-xs" style={{ color: C.coffee }}>{USER.nextTier - USER.points} poin lagi menuju Platinum Member</p>
      </div>

      <div className="rounded-2xl p-5 space-y-4" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
        <p className="text-sm font-bold" style={{ color: C.ink }}>Informasi Kontak</p>
        <div className="flex items-center gap-3 text-sm" style={{ color: C.coffeeDeep }}>
          <Mail size={16} color={C.coffee} /> {USER.email}
        </div>
        <div className="flex items-center gap-3 text-sm" style={{ color: C.coffeeDeep }}>
          <Phone size={16} color={C.coffee} /> {USER.phone}
        </div>
      </div>

      <div className="rounded-2xl overflow-hidden" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
        {SETTINGS_ROWS.map((row, i) => (
          <button
            key={row.label}
            className="w-full flex items-center justify-between px-5 py-4 text-sm font-semibold"
            style={{ color: C.coffeeDeep, borderTop: i === 0 ? "none" : `1px solid ${C.latteDeep}` }}
          >
            <span className="flex items-center gap-3"><row.icon size={17} color={C.coffee} /> {row.label}</span>
            <ChevronRight size={16} color={C.coffee} />
          </button>
        ))}
      </div>
    </div>
  );
}
