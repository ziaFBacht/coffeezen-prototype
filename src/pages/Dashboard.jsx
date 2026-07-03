import React from "react";
import { Calendar, MapPinned, Award } from "lucide-react";
import { C, displayFont } from "../constants/theme";
import { CAFES } from "../data/cafes";
import { RESERVATIONS } from "../data/reservations";
import { USER } from "../data/user";
import CafePhoto from "../components/CafePhoto";
import StarRating from "../components/StarRating";
import TicketCard from "../components/TicketCard";

export default function Dashboard({ openCafe, setPage }) {
  const upcoming = RESERVATIONS.find((r) => r.status === "Akan Datang");

  return (
    <div className="p-5 md:p-8 space-y-8">
      <div>
        <p className="text-sm" style={{ color: C.coffee }}>Selamat siang,</p>
        <h2 className="text-2xl font-black" style={{ ...displayFont, color: C.ink }}>{USER.name.split(" ")[0]} ✋</h2>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {[
          { label: "Reservasi Aktif", value: "1", icon: Calendar },
          { label: "Cafe Dikunjungi", value: "12", icon: MapPinned },
          { label: "Poin Loyalti", value: USER.points, icon: Award },
        ].map((s, i) => (
          <div key={i} className="p-5 rounded-2xl flex items-center gap-4" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0" style={{ background: C.latte }}>
              <s.icon size={19} color={C.coffeeDeep} />
            </div>
            <div>
              <p className="text-xl font-black" style={{ ...displayFont, color: C.ink }}>{s.value}</p>
              <p className="text-xs" style={{ color: C.coffee }}>{s.label}</p>
            </div>
          </div>
        ))}
      </div>

      {upcoming && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-bold text-lg" style={{ ...displayFont, color: C.ink }}>Reservasi mendatang</h3>
            <button onClick={() => setPage("history")} className="text-xs font-bold" style={{ color: C.caramel }}>Lihat semua</button>
          </div>
          <div className="max-w-xl">
            <TicketCard r={upcoming} onClick={() => setPage("history")} />
          </div>
        </div>
      )}

      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-lg" style={{ ...displayFont, color: C.ink }}>Direkomendasikan untukmu</h3>
          <button onClick={() => setPage("cafelist")} className="text-xs font-bold" style={{ color: C.caramel }}>Lihat semua</button>
        </div>
        <div className="flex gap-4 overflow-x-auto pb-2">
          {CAFES.slice(0, 4).map((cf) => (
            <button
              key={cf.id}
              onClick={() => openCafe(cf.id)}
              className="text-left rounded-2xl overflow-hidden shrink-0 w-60 shadow-sm"
              style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}
            >
              <CafePhoto hue={cf.hue} className="h-28 w-full" />
              <div className="p-3.5">
                <div className="flex items-center justify-between mb-1">
                  <h4 className="font-bold text-sm" style={{ ...displayFont, color: C.ink }}>{cf.name}</h4>
                  <StarRating rating={cf.rating} />
                </div>
                <p className="text-xs" style={{ color: C.coffee }}>{cf.area}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
