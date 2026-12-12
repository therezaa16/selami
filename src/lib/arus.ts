// Aturan peringatan "Arus Kuat": dari 5 check-in terakhir,
// jika 3 atau lebih bernilai stres 4 ke atas, tampilkan peringatan.

export const BATAS_STRES_TINGGI = 4;
export const JUMLAH_DIPERIKSA = 5;
export const MINIMAL_STRES_TINGGI = 3;

/** stresTerbaru: nilai stres check-in, urut dari yang terbaru. */
export function arusKuat(stresTerbaru: number[]): boolean {
  const diperiksa = stresTerbaru.slice(0, JUMLAH_DIPERIKSA);
  return diperiksa.filter((s) => s >= BATAS_STRES_TINGGI).length >= MINIMAL_STRES_TINGGI;
}
