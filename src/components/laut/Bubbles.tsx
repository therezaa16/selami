// Gelembung dekoratif. Posisi dibuat tetap (bukan acak) supaya tampilan server dan browser sama.
const GELEMBUNG = [
  { kiri: 6, ukuran: 10, durasi: 14, tunda: 0 },
  { kiri: 14, ukuran: 18, durasi: 18, tunda: 4 },
  { kiri: 23, ukuran: 8, durasi: 12, tunda: 7 },
  { kiri: 35, ukuran: 14, durasi: 20, tunda: 2 },
  { kiri: 47, ukuran: 6, durasi: 11, tunda: 9 },
  { kiri: 58, ukuran: 20, durasi: 22, tunda: 5 },
  { kiri: 67, ukuran: 9, durasi: 15, tunda: 1 },
  { kiri: 76, ukuran: 16, durasi: 19, tunda: 8 },
  { kiri: 85, ukuran: 7, durasi: 13, tunda: 3 },
  { kiri: 93, ukuran: 12, durasi: 17, tunda: 6 },
];

export default function Bubbles({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {GELEMBUNG.map((g, i) => (
        <span
          key={i}
          className="gelembung"
          style={{
            left: `${g.kiri}%`,
            width: g.ukuran,
            height: g.ukuran,
            animationDuration: `${g.durasi}s`,
            animationDelay: `${g.tunda}s`,
          }}
        />
      ))}
    </div>
  );
}
