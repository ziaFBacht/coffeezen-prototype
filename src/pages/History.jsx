import React, { useState } from "react";
import { C } from "../constants/theme";
import { RESERVATIONS } from "../data/reservations";
import TicketCard from "../components/TicketCard";

const TABS = ["Semua", "Akan Datang", "Selesai", "Dibatalkan"];

export default function History() {
  const [filter, setFilter] = useState("Semua");
  const filtered = RESERVATIONS.filter((r) => filter === "Semua" || r.status === filter);

  return (
    <div className="p-5 md:p-8 space-y-5">
      <div className="flex gap-2 overflow-x-auto pb-1">
        {TABS.map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap"
            style={{ background: filter === t ? C.coffeeDeep : C.latte, color: filter === t ? "#fff" : C.coffeeDeep }}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((r) => <TicketCard key={r.id} r={r} onClick={() => {}} />)}
      </div>
      {filtered.length === 0 && (
        <p className="text-sm text-center py-10" style={{ color: C.coffee }}>Belum ada reservasi pada kategori ini.</p>
      )}
    </div>
  );
}
