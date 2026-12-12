// Utilitas waktu dengan zona WIB (Asia/Jakarta). Server Vercel berjalan di UTC,
// jadi "hari ini" harus dihitung dengan offset WIB, bukan jam server.

const OFFSET_WIB_MS = 7 * 60 * 60 * 1000;

/** Awal hari (00.00 WIB) untuk tanggal tertentu, dikembalikan sebagai Date UTC. */
export function awalHariWIB(tanggal: Date = new Date()): Date {
  const wib = new Date(tanggal.getTime() + OFFSET_WIB_MS);
  wib.setUTCHours(0, 0, 0, 0);
  return new Date(wib.getTime() - OFFSET_WIB_MS);
}

export function jamWIB(tanggal: Date = new Date()): number {
  return new Date(tanggal.getTime() + OFFSET_WIB_MS).getUTCHours();
}

export function sapaan(jam: number): string {
  if (jam >= 4 && jam < 11) return "Selamat pagi";
  if (jam >= 11 && jam < 15) return "Selamat siang";
  if (jam >= 15 && jam < 18) return "Selamat sore";
  return "Selamat malam";
}

export function formatTanggalPanjang(tanggal: Date = new Date()): string {
  return tanggal.toLocaleDateString("id-ID", {
    timeZone: "Asia/Jakarta",
    weekday: "long",
    day: "numeric",
    month: "long",
  });
}

export function formatWaktuRelatif(iso: string, sekarang: Date = new Date()): string {
  const t = new Date(iso);
  const hariIni = awalHariWIB(sekarang).getTime();
  const kemarin = hariIni - 24 * 60 * 60 * 1000;
  const jam = t.toLocaleTimeString("id-ID", { timeZone: "Asia/Jakarta", hour: "2-digit", minute: "2-digit" });
  if (t.getTime() >= hariIni) return `Hari ini, ${jam}`;
  if (t.getTime() >= kemarin) return `Kemarin, ${jam}`;
  return t.toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", day: "numeric", month: "short" }) + `, ${jam}`;
}
