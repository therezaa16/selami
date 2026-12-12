// Pengolahan data Laporan Arus: mengelompokkan sesi dan check-in 7 hari terakhir per tanggal (WIB).

const OFFSET_WIB_MS = 7 * 60 * 60 * 1000;
const SATU_HARI_MS = 24 * 60 * 60 * 1000;
export const JUMLAH_HARI = 7;

export type SesiMentah = {
  id: string;
  started_at: string;
  focused_seconds: number;
  distraction_count: number;
};

export type CheckinMentah = {
  session_id: string | null;
  kind: "pre" | "post";
  stress: number;
};

export type DataHarian = {
  kunci: string; // YYYY-MM-DD (WIB)
  label: string; // "Sab"
  menit: number;
  distraksi: number;
  stresSebelum: number | null;
  stresSesudah: number | null;
};

export type RingkasanLaporan = {
  harian: DataHarian[];
  totalMenit: number;
  totalSesi: number;
  totalDistraksi: number;
  rataStresSebelum: number | null;
  rataStresSesudah: number | null;
  sesiTerlama: number; // menit
};

/** Tanggal WIB dalam format YYYY-MM-DD. */
export function kunciHariWIB(waktu: Date | string): string {
  const t = typeof waktu === "string" ? new Date(waktu) : waktu;
  return new Date(t.getTime() + OFFSET_WIB_MS).toISOString().slice(0, 10);
}

/** Awal rentang laporan: 00.00 WIB, 6 hari sebelum hari ini. */
export function awalRentangWIB(sekarang: Date = new Date()): Date {
  const wib = new Date(sekarang.getTime() + OFFSET_WIB_MS);
  wib.setUTCHours(0, 0, 0, 0);
  return new Date(wib.getTime() - OFFSET_WIB_MS - (JUMLAH_HARI - 1) * SATU_HARI_MS);
}

function rata(nilai: number[]): number | null {
  if (nilai.length === 0) return null;
  return Math.round((nilai.reduce((a, b) => a + b, 0) / nilai.length) * 10) / 10;
}

export function olahLaporan(
  sesi: SesiMentah[],
  checkin: CheckinMentah[],
  sekarang: Date = new Date()
): RingkasanLaporan {
  const awal = awalRentangWIB(sekarang);

  // Siapkan 7 hari berurutan, dari yang terlama ke hari ini
  const harian: DataHarian[] = Array.from({ length: JUMLAH_HARI }, (_, i) => {
    const tanggal = new Date(awal.getTime() + i * SATU_HARI_MS);
    return {
      kunci: kunciHariWIB(tanggal),
      label: tanggal.toLocaleDateString("id-ID", { timeZone: "Asia/Jakarta", weekday: "short" }),
      menit: 0,
      distraksi: 0,
      stresSebelum: null,
      stresSesudah: null,
    };
  });
  const indeksHari = new Map(harian.map((h, i) => [h.kunci, i]));

  // Check-in dikelompokkan per sesi
  const cekPerSesi = new Map<string, { pre?: number; post?: number }>();
  for (const c of checkin) {
    if (!c.session_id) continue;
    const entri = cekPerSesi.get(c.session_id) ?? {};
    entri[c.kind] = c.stress;
    cekPerSesi.set(c.session_id, entri);
  }

  const stresSebelumPerHari: number[][] = harian.map(() => []);
  const stresSesudahPerHari: number[][] = harian.map(() => []);
  const semuaSebelum: number[] = [];
  const semuaSesudah: number[] = [];
  let sesiTerlama = 0;

  for (const s of sesi) {
    const i = indeksHari.get(kunciHariWIB(s.started_at));
    if (i === undefined) continue;
    harian[i].menit += s.focused_seconds / 60;
    harian[i].distraksi += s.distraction_count;
    sesiTerlama = Math.max(sesiTerlama, s.focused_seconds / 60);

    const cek = cekPerSesi.get(s.id);
    // Hanya sesi yang punya cek sebelum DAN sesudah, supaya perbandingannya adil
    if (cek?.pre !== undefined && cek?.post !== undefined) {
      stresSebelumPerHari[i].push(cek.pre);
      stresSesudahPerHari[i].push(cek.post);
      semuaSebelum.push(cek.pre);
      semuaSesudah.push(cek.post);
    }
  }

  harian.forEach((h, i) => {
    h.menit = Math.round(h.menit);
    h.stresSebelum = rata(stresSebelumPerHari[i]);
    h.stresSesudah = rata(stresSesudahPerHari[i]);
  });

  return {
    harian,
    totalMenit: harian.reduce((n, h) => n + h.menit, 0),
    totalSesi: sesi.filter((s) => indeksHari.has(kunciHariWIB(s.started_at))).length,
    totalDistraksi: harian.reduce((n, h) => n + h.distraksi, 0),
    rataStresSebelum: rata(semuaSebelum),
    rataStresSesudah: rata(semuaSesudah),
    sesiTerlama: Math.round(sesiTerlama),
  };
}
