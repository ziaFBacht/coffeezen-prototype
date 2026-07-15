import React, { useEffect, useMemo, useState } from "react";
import { Search, Filter, MapPin, Clock, Loader2 } from "lucide-react";
import { C, displayFont } from "../constants/theme";
import { fetchCafes } from "../services/api";
import CafePhoto from "../components/CafePhoto";
import StarRating from "../components/StarRating";
import { Badge } from "../components/Badge";

const FILTERS = ["Semua", "Wi-Fi Kencang", "Outdoor", "Meeting Room", "Pet Friendly", "Specialty Coffee"];

export default function CafeList({ openCafe }) {
  const [cafes, setCafes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Semua");

  useEffect(() => {
    fetchCafes()
      .then((res) => setCafes(res.data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered = useMemo(() => {
    return cafes.filter((cf) => {
      const matchQuery = (cf.name + cf.area).toLowerCase().includes(query.toLowerCase());
      const matchFilter = filter === "Semua" || cf.tags.includes(filter);
      return matchQuery && matchFilter;
    });
  }, [cafes, query, filter]);

  return (
    <div className="p-5 md:p-8 space-y-6">
      <div className="flex items-center gap-3 px-4 py-3 rounded-xl" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
        <Search size={18} color={C.coffee} />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Cari nama cafe atau lokasi..."
          className="flex-1 outline-none text-sm bg-transparent"
          style={{ color: C.ink }}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {FILTERS.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap flex items-center gap-1.5"
            style={{
              background: filter === f ? C.coffeeDeep : C.latte,
              color: filter === f ? "#fff" : C.coffeeDeep,
            }}
          >
            {f === "Semua" && <Filter size={12} />} {f}
          </button>
        ))}
      </div>

      {loading && (
        <div className="flex items-center gap-2 text-sm py-6" style={{ color: C.coffee }}>
          <Loader2 size={16} className="animate-spin" /> Memuat daftar cafe...
        </div>
      )}
      {error && <p className="text-sm" style={{ color: C.danger }}>Gagal memuat data: {error}</p>}

      {!loading && !error && (
        <>
          <p className="text-xs" style={{ color: C.coffee }}>{filtered.length} cafe ditemukan</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((cf) => (
              <button
                key={cf.id}
                onClick={() => openCafe(cf.id)}
                className="text-left rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition"
                style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}
              >
                <div className="relative">
                  <CafePhoto hue={cf.hue} className="h-36 w-full" />
                  <div className="absolute top-3 right-3">
                    <Badge tone={cf.seats.available > 8 ? "success" : "danger"}>
                      {cf.seats.available} kursi kosong
                    </Badge>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="font-bold" style={{ ...displayFont, color: C.ink }}>{cf.name}</h3>
                    <StarRating rating={cf.rating} />
                  </div>
                  <p className="text-xs mb-3 flex items-center gap-1" style={{ color: C.coffee }}><MapPin size={12} /> {cf.area} · {cf.distance}</p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {cf.tags.slice(0, 2).map((t) => <Badge key={t}>{t}</Badge>)}
                  </div>
                  <div className="flex items-center justify-between text-xs font-semibold" style={{ color: C.coffeeDeep }}>
                    <span>{cf.price}</span>
                    <span className="flex items-center gap-1"><Clock size={12} /> {cf.hours}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
