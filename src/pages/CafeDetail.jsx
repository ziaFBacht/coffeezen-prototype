import React, { useEffect, useMemo, useState } from "react";
import {
  ChevronLeft, MapPin, Clock, CreditCard, Sofa, Calendar, Plus, Minus, Coffee,
  Sparkles, QrCode, Wallet, Banknote, Loader2, AlertCircle,
} from "lucide-react";
import { C, displayFont } from "../constants/theme";
import { TAG_ICON } from "../constants/tagIcons";
import { rupiah, formatDate } from "../utils/format";
import { useAuth } from "../context/AuthContext";
import { fetchCafeDetail, fetchMenu, createReservation } from "../services/api";
import CafePhoto from "../components/CafePhoto";
import StarRating from "../components/StarRating";
import { Badge } from "../components/Badge";

const TIMES = ["09.00", "11.00", "13.00", "15.00", "16.00", "18.00", "20.00"];
const TABLE_TYPES = ["Indoor", "Outdoor", "VIP / Meeting Room"];

const PAYMENT_METHODS = [
  { key: "QRIS", label: "QRIS", icon: QrCode },
  { key: "E-Wallet (OVO/DANA/GoPay)", label: "E-Wallet (OVO/DANA/GoPay)", icon: Wallet },
  { key: "Kartu Debit/Kredit", label: "Kartu Debit/Kredit", icon: CreditCard },
  { key: "Bayar di Tempat", label: "Bayar di Tempat", icon: Banknote },
];

export default function CafeDetail({ cafeId, back, onConfirm }) {
  const { user, token } = useAuth();
  const [cafe, setCafe] = useState(null);
  const [menu, setMenu] = useState({});
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const [tab, setTab] = useState("info"); // info | menu | reserve
  const [date, setDate] = useState("2026-07-05");
  const [time, setTime] = useState("16.00");
  const [guests, setGuests] = useState(2);
  const [tableType, setTableType] = useState("Indoor");
  const [note, setNote] = useState("");
  const [payment, setPayment] = useState("QRIS");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    setLoading(true);
    setLoadError("");
    Promise.all([fetchCafeDetail(cafeId), fetchMenu()])
      .then(([cafeRes, menuRes]) => {
        setCafe(cafeRes.data);
        setMenu(menuRes.data);
      })
      .catch((err) => setLoadError(err.message))
      .finally(() => setLoading(false));
  }, [cafeId]);

  // Kategori menu favorit pengguna ditampilkan lebih dulu + diberi label rekomendasi
  const orderedMenu = useMemo(() => {
    return Object.entries(menu).sort(([catA], [catB]) => {
      const aPref = user.preferences.includes(catA) ? 0 : 1;
      const bPref = user.preferences.includes(catB) ? 0 : 1;
      return aPref - bPref;
    });
  }, [menu, user.preferences]);

  const selectedPayment = PAYMENT_METHODS.find((p) => p.key === payment);

  const handleConfirm = async () => {
    setSubmitError("");
    setSubmitting(true);
    try {
      const res = await createReservation(token, {
        cafeId: cafe.id,
        date: formatDate(date),
        time,
        guests,
        table: tableType,
        payment: selectedPayment.label,
        note,
      });
      onConfirm(res.data);
    } catch (err) {
      setSubmitError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="p-8 flex items-center gap-2 text-sm" style={{ color: C.coffee }}>
        <Loader2 size={16} className="animate-spin" /> Memuat detail cafe...
      </div>
    );
  }

  if (loadError || !cafe) {
    return (
      <div className="p-8 space-y-4">
        <p className="text-sm" style={{ color: C.danger }}>Gagal memuat cafe: {loadError || "Data tidak ditemukan."}</p>
        <button onClick={back} className="text-sm font-bold" style={{ color: C.coffeeDeep }}>← Kembali ke Daftar Cafe</button>
      </div>
    );
  }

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
            <span className="flex items-center gap-1.5"><Sparkles size={14} /> Biaya reservasi {rupiah(cafe.reservationFee)}</span>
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
            <div className="flex items-center gap-2 px-4 py-3 rounded-xl" style={{ background: C.latte }}>
              <Sparkles size={16} color={C.coffee} />
              <p className="text-xs font-semibold" style={{ color: C.coffeeDeep }}>
                Menu diurutkan berdasarkan preferensimu: {user.preferences.join(" & ")}
              </p>
            </div>

            {orderedMenu.map(([cat, items]) => {
              const isPreferred = user.preferences.includes(cat);
              return (
                <div key={cat}>
                  <div className="flex items-center gap-2 mb-3">
                    <h3 className="font-bold" style={{ ...displayFont, color: C.ink }}>{cat}</h3>
                    {isPreferred && <Badge tone="caramel">Sesuai preferensimu</Badge>}
                  </div>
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
              );
            })}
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
                <label className="text-xs font-bold mb-1.5 block" style={{ color: C.coffeeDeep }}>Metode Pembayaran</label>
                <div className="grid grid-cols-2 gap-2">
                  {PAYMENT_METHODS.map((m) => (
                    <button
                      key={m.key}
                      onClick={() => setPayment(m.key)}
                      className="flex items-center gap-2 px-3.5 py-2.5 rounded-lg text-xs font-bold text-left"
                      style={{ background: payment === m.key ? C.coffeeDeep : C.latte, color: payment === m.key ? "#fff" : C.coffeeDeep }}
                    >
                      <m.icon size={15} /> {m.label}
                    </button>
                  ))}
                </div>
                <p className="text-[11px] mt-1.5" style={{ color: C.coffee }}>
                  Pembayaran ini hanya untuk biaya reservasi kursi. Menu makanan & minuman dibayar langsung di cafe.
                </p>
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
                <div className="flex justify-between"><span>Pembayaran</span><span className="font-semibold">{selectedPayment.label}</span></div>
              </div>
              <div className="border-t border-dashed my-4" style={{ borderColor: C.caramel }} />
              <div className="flex justify-between text-sm mb-5">
                <span style={{ color: C.coffeeDeep }}>Biaya reservasi</span>
                <span className="font-bold" style={{ color: C.ink }}>{rupiah(cafe.reservationFee)}</span>
              </div>

              {submitError && (
                <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg mb-3 text-xs font-semibold" style={{ background: C.dangerBg, color: C.danger }}>
                  <AlertCircle size={14} /> {submitError}
                </div>
              )}

              <button
                onClick={handleConfirm}
                disabled={submitting}
                className="w-full py-3.5 rounded-xl text-sm font-bold text-white hover:opacity-90 transition flex items-center justify-center gap-2 disabled:opacity-60"
                style={{ background: C.coffeeDeep }}
              >
                {submitting && <Loader2 size={16} className="animate-spin" />}
                {submitting ? "Menyimpan..." : "Konfirmasi Reservasi"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
