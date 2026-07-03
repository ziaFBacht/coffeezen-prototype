import React from "react";
import { Calendar, Clock, Users, Sofa, ChevronRight } from "lucide-react";
import { C, displayFont, bodyFont } from "../constants/theme";
import { StatusBadge } from "./Badge";

export default function TicketCard({ r, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full text-left relative rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
      style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}
    >
      <div className="flex">
        <div className="w-2.5 flex flex-col justify-between py-2" style={{ background: C.coffeeDeep }}>
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="w-2.5 h-2.5 rounded-full mx-auto" style={{ background: C.cream, marginLeft: "-1px" }} />
          ))}
        </div>
        <div className="flex-1 p-4">
          <div className="flex items-center justify-between mb-1">
            <p className="text-xs tracking-wide uppercase" style={{ color: C.caramel, ...bodyFont }}>Tiket {r.id}</p>
            <StatusBadge status={r.status} />
          </div>
          <h4 className="text-lg font-bold" style={{ ...displayFont, color: C.ink }}>{r.cafe}</h4>
          <p className="text-sm mb-3" style={{ color: C.coffee }}>{r.area}</p>
          <div className="flex flex-wrap gap-4 text-xs" style={{ color: C.coffeeDeep }}>
            <span className="flex items-center gap-1"><Calendar size={13} /> {r.date}</span>
            <span className="flex items-center gap-1"><Clock size={13} /> {r.time}</span>
            <span className="flex items-center gap-1"><Users size={13} /> {r.guests} tamu</span>
            <span className="flex items-center gap-1"><Sofa size={13} /> {r.table}</span>
          </div>
        </div>
      </div>
      <div className="border-t border-dashed mx-4" style={{ borderColor: C.latteDeep }} />
      <div className="px-4 py-2 flex items-center justify-between">
        <span className="text-xs" style={{ color: C.coffee }}>Tunjukkan kode ini saat check-in</span>
        <ChevronRight size={16} color={C.coffee} />
      </div>
    </button>
  );
}
