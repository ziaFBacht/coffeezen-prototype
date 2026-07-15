import React from "react";
import { CheckCircle2 } from "lucide-react";
import { C, displayFont } from "../constants/theme";
import { rupiah } from "../utils/format";

export default function ConfirmModal({ data, onClose, onSeeHistory }) {
  if (!data) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-5" style={{ background: "rgba(0,0,0,0.45)" }}>
      <div className="w-full max-w-sm rounded-2xl overflow-hidden" style={{ background: C.card }}>
        <div className="p-6 text-center" style={{ background: C.coffeeDeep }}>
          <CheckCircle2 size={40} color={C.caramelSoft} className="mx-auto mb-2" />
          <h3 className="text-lg font-black text-white" style={{ ...displayFont }}>Reservasi Berhasil!</h3>
          <p className="text-xs" style={{ color: C.latte }}>Sampai jumpa di cafe pilihanmu</p>
        </div>
        <div className="p-6">
          <p className="text-xs uppercase tracking-widest mb-1 text-center" style={{ color: C.caramel }}>Kode Reservasi</p>
          <p className="text-2xl font-black text-center mb-5" style={{ ...displayFont, color: C.ink }}>{data.id}</p>
          <div className="space-y-2 text-sm mb-5" style={{ color: C.coffeeDeep }}>
            <div className="flex justify-between"><span>Cafe</span><span className="font-semibold">{data.cafe}</span></div>
            <div className="flex justify-between"><span>Tanggal</span><span className="font-semibold">{data.date}</span></div>
            <div className="flex justify-between"><span>Jam</span><span className="font-semibold">{data.time}</span></div>
            <div className="flex justify-between"><span>Tamu</span><span className="font-semibold">{data.guests} orang</span></div>
            <div className="flex justify-between"><span>Meja</span><span className="font-semibold">{data.table}</span></div>
            <div className="flex justify-between"><span>Pembayaran</span><span className="font-semibold">{data.payment}</span></div>
            <div className="flex justify-between"><span>Biaya reservasi</span><span className="font-semibold">{rupiah(data.fee)}</span></div>
          </div>
          <button onClick={onSeeHistory} className="w-full py-3 rounded-xl text-sm font-bold text-white mb-2" style={{ background: C.coffeeDeep }}>
            Lihat Riwayat Reservasi
          </button>
          <button onClick={onClose} className="w-full py-3 rounded-xl text-sm font-bold" style={{ background: C.latte, color: C.coffeeDeep }}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}
