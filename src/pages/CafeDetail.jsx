import React, { useState } from "react";
import {
  ChevronLeft, MapPin, Clock, CreditCard, Sofa, Calendar, Plus, Minus, Coffee,
} from "lucide-react";
import { C, displayFont } from "../constants/theme";
import { CAFES } from "../data/cafes";
import { MENU } from "../data/menu";
import { TAG_ICON } from "../constants/tagIcons";
import { rupiah } from "../utils/format";
import CafePhoto from "../components/CafePhoto";
import StarRating from "../components/StarRating";
import { Badge } from "../components/Badge";

const TIMES = ["09.00", "11.00", "13.00", "15.00", "16.00", "18.00", "20.00"];
const TABLE_TYPES = ["Indoor", "Outdoor", "VIP / Meeting Room"];

export default function CafeDetail({ cafeId, back, onConfirm }) {
  const cafe = CAFES.find((c) => c.id === cafeId) || CAFES[0];
  const [tab, setTab] = useState("info"); // info | menu | reserve
  const [date, setDate] = useState("2026-07-05");
  const [time, setTime] = useState("16.00");
  const [guests, setGuests] = useState(2);
  const [tableType, setTableType] = useState("Indoor");
  const [note, setNote] = useState("");

  return (
    <div className="pb-10">
      <div className="relative">
        <CafePhoto hue={cafe.hue} className="h-52 md:h-64 w-full" />
        <button onClick={back} className="absolute top-4 left-4 w-9 h-9 rounded-full flex items-center justify-center" style={{ background: "rgba(255,255,255,0.9)" }}>
          <ChevronLeft size={18} color={C.coffeeDeep} />
        </button>
        <div className="absolute top-4 right-4">
          <Badge tone={cafe.seats.available > 8 ? "success" : "danger"}>{cafe.seats.available}/{cafe.seats.total} kursi tersedia</Badge>
        </div>
      </div>

      <div className="px-5 md:px-8 -mt-6 relative">
        <div className="rounded-2xl p-5 md:p-6 shadow-sm" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
          <div className="flex flex-wrap items-start justify-between gap-3 mb-2">
            <div>
              <h2 className="text-2xl font-black" style={{ ...displayFont, color: C.ink }}>{cafe.name}</h2>
              <p className="text-sm flex items-center gap-1 mt-1" style={{ color: C.coffee }}><MapPin size={14} /> {cafe.area} · {cafe.distance}</p>
            </div>
            <div className="text-right">
              <StarRating rating={cafe.rating} />
              <p className="text-xs" style={{ color: C.coffee }}>{cafe.reviews} ulasan</p>
            </div>
          </div>
          <p className="text-sm mt-3 mb-4" style={{ color: C.coffeeDeep }}>{cafe.desc}</p>
          <div className="flex flex-wrap gap-2 mb-2">
            {cafe.tags.map((t) => {
              const Icon = TAG_ICON[t] || Coffee;
              return (
                <span key={t} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold" style={{ background: C.latte, color: C.coffeeDeep }}>
                  <Icon size={12} /> {t}
                </span>
              );
            })}
          </div>
          <div className="flex items-center gap-6 mt-4 text-sm font-semibold" style={{ color: C.coffeeDeep }}>
            <span className="flex items-center gap-1.5"><Clock size={14} /> {cafe.hours}</span>
            <span className="flex items-center gap-1.5"><CreditCard size={14} /> {cafe.price}</span>
          </div>
        </div>

        {/* tabs */}
        <div className="flex gap-2 mt-6 mb-5">
          {[{ k: "info", l: "Info & Meja" }, { k: "menu", l: "Menu" }, { k: "reserve", l: "Reservasi" }].map((t) => (
            <button
              key={t.k}
              onClick={() => setTab(t.k)}
              className="px-4 py-2.5 rounded-full text-sm font-bold"
              style={{ background: tab === t.k ? C.coffeeDeep : C.latte, color: tab === t.k ? "#fff" : C.coffeeDeep }}
            >
              {t.l}
            </button>
          ))}
        </div>

        {tab === "info" && (
          <div className="grid sm:grid-cols-3 gap-4">
            {TABLE_TYPES.map((t) => (
              <div key={t} className="p-4 rounded-2xl" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
                <Sofa size={18} color={C.coffee} className="mb-2" />
                <p className="font-bold text-sm mb-1" style={{ color: C.ink }}>{t}</p>
                <p className="text-xs" style={{ color: C.coffee }}>Tersedia {Math.max(2, Math.floor(cafe.seats.available / 3))} meja</p>
              </div>
            ))}
          </div>
        )}

        {tab === "menu" && (
          <div className="space-y-6">
            {Object.entries(MENU).map(([cat, items]) => (
              <div key={cat}>
                <h3 className="font-bold mb-3" style={{ ...displayFont, color: C.ink }}>{cat}</h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {items.map((it) => (
                    <div key={it.name} className="flex items-center justify-between p-3.5 rounded-xl" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
                      <div className="pr-3">
                        <p className="font-semibold text-sm" style={{ color: C.ink }}>{it.name}</p>
                        <p className="text-xs" style={{ color: C.coffee }}>{it.desc}</p>
                      </div>
                      <span className="text-sm font-bold shrink-0" style={{ color: C.coffeeDeep }}>{rupiah(it.price)}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        {tab === "reserve" && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-5">
              <div>
                <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Tanggal</label>
                <div className="flex items-center gap-2 px-4 py-3 rounded-xl" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
                  <Calendar size={16} color={C.coffee} />
                  <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="flex-1 outline-none text-sm bg-transparent" style={{ color: C.ink }} />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Jam Kedatangan</label>
                <div className="flex flex-wrap gap-2">
                  {TIMES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTime(t)}
                      className="px-3.5 py-2 rounded-lg text-xs font-bold"
                      style={{ background: time === t ? C.coffeeDeep : C.latte, color: time === t ? "#fff" : C.coffeeDeep }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Jumlah Tamu</label>
                <div className="flex items-center gap-4 px-4 py-2.5 rounded-xl w-fit" style={{ background: C.card, border: `1px solid ${C.latteDeep}` }}>
                  <button onClick={() => setGuests((g) => Math.max(1, g - 1))}><Minus size={16} color={C.coffeeDeep} /></button>
                  <span className="font-bold text-sm w-4 text-center" style={{ color: C.ink }}>{guests}</span>
                  <button onClick={() => setGuests((g) => Math.min(12, g + 1))}><Plus size={16} color={C.coffeeDeep} /></button>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Jenis Meja</label>
                <div className="flex flex-wrap gap-2">
                  {TABLE_TYPES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setTableType(t)}
                      className="px-3.5 py-2 rounded-lg text-xs font-bold"
                      style={{ background: tableType === t ? C.coffeeDeep : C.latte, color: tableType === t ? "#fff" : C.coffeeDeep }}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Catatan (opsional)</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  rows={3}
                  placeholder="Contoh: dekat colokan listrik"
                  className="w-full px-4 py-3 rounded-xl outline-none text-sm resize-none"
                  style={{ background: C.card, border: `1px solid ${C.latteDeep}`, color: C.ink }}
                />
              </div>
            </div>

            <div className="h-fit rounded-2xl p-5" style={{ background: C.latte }}>
              <h4 className="font-bold mb-4" style={{ ...displayFont, color: C.ink }}>Ringkasan Reservasi</h4>
              <div className="space-y-2.5 text-sm mb-4" style={{ color: C.coffeeDeep }}>
                <div className="flex justify-between"><span>Cafe</span><span className="font-semibold">{cafe.name}</span></div>
                <div className="flex justify-between"><span>Tanggal</span><span className="font-semibold">{date}</span></div>
                <div className="flex justify-between"><span>Jam</span><span className="font-semibold">{time}</span></div>
                <div className="flex justify-between"><span>Tamu</span><span className="font-semibold">{guests} orang</span></div>
                <div className="flex justify-between"><span>Meja</span><span className="font-semibold">{tableType}</span></div>
              </div>
              <div className="border-t border-dashed my-4" style={{ borderColor: C.caramel }} />
              <div className="flex justify-between text-sm mb-5">
                <span style={{ color: C.coffeeDeep }}>Biaya reservasi</span>
                <span className="font-bold" style={{ color: C.ink }}>Rp5.000</span>
              </div>
              <button
                onClick={() => onConfirm({ cafe: cafe.name, area: cafe.area, date, time, guests, table: tableType })}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white hover:opacity-90 transition"
                style={{ background: C.coffeeDeep }}
              >
                Konfirmasi Reservasi
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
