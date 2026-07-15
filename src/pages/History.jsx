import React, { useEffect, useState } from "react";
import { Loader2 } from "lucide-react";
import { C } from "../constants/theme";
import { useAuth } from "../context/AuthContext";
import { fetchReservations } from "../services/api";
import TicketCard from "../components/TicketCard";

const TABS = ["Semua", "Akan Datang", "Selesai", "Dibatalkan"];

export default function History() {
  const { token } = useAuth();
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("Semua");

  useEffect(() => {
    fetchReservations(token)
      .then((res) => setReservations(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = reservations.filter((r) => filter === "Semua" || r.status === filter);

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

      {loading && (
        <div className="flex items-center gap-2 text-sm py-6" style={{ color: C.coffee }}>
          <Loader2 size={16} className="animate-spin" /> Memuat riwayat reservasi...
        </div>
      )}
      {error && <p className="text-sm" style={{ color: C.danger }}>Gagal memuat data: {error}</p>}

      {!loading && !error && (
        <>
          <div className="grid md:grid-cols-2 gap-4">
            {filtered.map((r) => <TicketCard key={r.id} r={r} onClick={() => {}} />)}
          </div>
          {filtered.length === 0 && (
            <p className="text-sm text-center py-10" style={{ color: C.coffee }}>Belum ada reservasi pada kategori ini.</p>
          )}
        </>
      )}
    </div>
  );
}
