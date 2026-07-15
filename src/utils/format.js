export const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

const MONTHS_ID = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"];

// Ubah "2026-07-05" (dari <input type="date">) jadi "05 Jul 2026" agar konsisten dengan data riwayat
export const formatDate = (isoDate) => {
  const [year, month, day] = isoDate.split("-");
  const monthName = MONTHS_ID[parseInt(month, 10) - 1] || month;
  return `${day} ${monthName} ${year}`;
};
