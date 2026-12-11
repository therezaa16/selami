// Aturan zona kedalaman SELAMI: semakin lama fokus, semakin dalam penyelaman.

export type ZonaId = "cahaya" | "senja" | "malam" | "palung";

export type Zona = {
  id: ZonaId;
  nama: string;
  mulaiMenit: number; // menit fokus saat zona ini dimulai
  mulaiMeter: number; // kedalaman saat zona ini dimulai
  warna: string; // warna latar saat zona dimulai
  pesan: string;
};

export const ZONA: Zona[] = [
  { id: "cahaya", nama: "Zona Cahaya", mulaiMenit: 0, mulaiMeter: 0, warna: "#0ea5e9", pesan: "Cahaya matahari masih menemanimu." },
  { id: "senja", nama: "Zona Senja", mulaiMenit: 5, mulaiMeter: 200, warna: "#0369a1", pesan: "Suara di permukaan mulai meredup." },
  { id: "malam", nama: "Zona Tengah Malam", mulaiMenit: 15, mulaiMeter: 1000, warna: "#0c2d48", pesan: "Hanya cahaya dari dalam dirimu." },
  { id: "palung", nama: "Palung", mulaiMenit: 30, mulaiMeter: 4000, warna: "#020617", pesan: "Tenang. Kamu sedang fokus sepenuhnya." },
];

const METER_PER_MENIT_PALUNG = 150;
const KEDALAMAN_MAKS = 11000;

export function zonaDari(menit: number): Zona {
  let hasil = ZONA[0];
  for (const z of ZONA) if (menit >= z.mulaiMenit) hasil = z;
  return hasil;
}

/** Kedalaman dalam meter, naik mulus di dalam setiap zona. */
export function kedalamanMeter(menit: number): number {
  for (let i = 0; i < ZONA.length - 1; i++) {
    const a = ZONA[i];
    const b = ZONA[i + 1];
    if (menit < b.mulaiMenit) {
      const t = (menit - a.mulaiMenit) / (b.mulaiMenit - a.mulaiMenit);
      return Math.round(a.mulaiMeter + t * (b.mulaiMeter - a.mulaiMeter));
    }
  }
  const palung = ZONA[ZONA.length - 1];
  return Math.min(
    KEDALAMAN_MAKS,
    Math.round(palung.mulaiMeter + (menit - palung.mulaiMenit) * METER_PER_MENIT_PALUNG)
  );
}

function hexKeRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

/** Warna latar yang berubah perlahan dari satu zona ke zona berikutnya. */
export function warnaLatar(menit: number): string {
  for (let i = 0; i < ZONA.length - 1; i++) {
    const a = ZONA[i];
    const b = ZONA[i + 1];
    if (menit < b.mulaiMenit) {
      const t = Math.max(0, (menit - a.mulaiMenit) / (b.mulaiMenit - a.mulaiMenit));
      const [r1, g1, b1] = hexKeRgb(a.warna);
      const [r2, g2, b2] = hexKeRgb(b.warna);
      const c = (x: number, y: number) => Math.round(x + (y - x) * t);
      return `rgb(${c(r1, r2)}, ${c(g1, g2)}, ${c(b1, b2)})`;
    }
  }
  return ZONA[ZONA.length - 1].warna;
}

/** Zona terdalam yang bisa dicapai dengan durasi tertentu. */
export function targetZona(durasiMenit: number): Zona {
  // Dikurangi 1 detik: tepat di batas zona berarti zona sebelumnya sudah dilalui sampai habis
  return zonaDari(Math.max(0, durasiMenit - 1 / 60));
}

export function formatMenitDetik(detik: number): string {
  const d = Math.max(0, Math.ceil(detik));
  const m = Math.floor(d / 60);
  const s = d % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

export function formatMeter(meter: number): string {
  return meter.toLocaleString("id-ID");
}
