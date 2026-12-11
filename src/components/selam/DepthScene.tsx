"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, ArrowUpToLine } from "lucide-react";
import Bubbles from "@/components/laut/Bubbles";
import { Button } from "@/components/ui/Button";
import {
  ZONA,
  formatMenitDetik,
  formatMeter,
  kedalamanMeter,
  warnaLatar,
  zonaDari,
} from "@/lib/zones";

type Props = {
  fokusDetik: number;
  durasiMenit: number;
  distraksi: number;
  jeda: boolean;
  naik: boolean; // tampilkan pesan "naik ke permukaan"
  cepat: boolean;
  onJeda: () => void;
  onSelesai: () => void;
};

function Ikan({ kelas, style, warna = "#7dd3fc" }: { kelas: string; style?: React.CSSProperties; warna?: string }) {
  return (
    <svg viewBox="0 0 64 32" className={`ikan ${kelas}`} style={style} aria-hidden>
      <ellipse cx="28" cy="16" rx="20" ry="10" fill={warna} opacity="0.85" />
      <path d="M46 16 L62 4 L58 16 L62 28 Z" fill={warna} opacity="0.7" />
      <circle cx="16" cy="13" r="2" fill="#020617" />
    </svg>
  );
}

const CAHAYA_BIOLUMINESEN = [
  { x: 12, y: 22, d: 0 },
  { x: 82, y: 18, d: 1.2 },
  { x: 25, y: 70, d: 2.1 },
  { x: 70, y: 62, d: 0.6 },
  { x: 50, y: 35, d: 1.7 },
  { x: 90, y: 80, d: 2.6 },
  { x: 8, y: 85, d: 0.9 },
];

export default function DepthScene({
  fokusDetik,
  durasiMenit,
  distraksi,
  jeda,
  naik,
  cepat,
  onJeda,
  onSelesai,
}: Props) {
  const menit = fokusDetik / 60;
  const zona = zonaDari(menit);
  const meter = kedalamanMeter(menit);
  const totalDetik = durasiMenit * 60;
  const sisa = Math.max(0, totalDetik - fokusDetik);
  const progres = Math.min(1, fokusDetik / totalDetik);

  // Lingkaran progres
  const R = 108;
  const KELILING = 2 * Math.PI * R;

  // Penanda di meter samping: posisi dari 0 m sampai kedalaman target sesi ini
  const meterTarget = Math.max(kedalamanMeter(durasiMenit), 1);
  const posisiPenanda = Math.min(1, meter / meterTarget);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col overflow-hidden text-buih"
      initial={{ backgroundColor: ZONA[0].warna }}
      animate={{ backgroundColor: warnaLatar(menit) }}
      transition={{ duration: 2, ease: "linear" }}
    >
      {/* Dekorasi per zona */}
      {zona.id === "cahaya" && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-2/3 bg-[linear-gradient(170deg,rgb(255_255_255/0.22),transparent_60%)]"
        />
      )}
      <Bubbles />
      {(zona.id === "cahaya" || zona.id === "senja") && (
        <>
          <Ikan kelas="ikan-kanan w-14" style={{ top: "28%", animationDuration: "26s" }} />
          <Ikan kelas="ikan-kanan w-9" style={{ top: "66%", animationDuration: "19s", animationDelay: "6s" }} warna="#bae6fd" />
        </>
      )}
      {zona.id === "senja" && (
        <Ikan kelas="ikan-kiri w-20" style={{ top: "48%", animationDuration: "32s", animationDelay: "3s" }} warna="#38bdf8" />
      )}
      {(zona.id === "malam" || zona.id === "palung") &&
        CAHAYA_BIOLUMINESEN.map((c, i) => (
          <span
            key={i}
            aria-hidden
            className="kedip absolute h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_12px_4px_rgb(103_232_249/0.6)]"
            style={{ left: `${c.x}%`, top: `${c.y}%`, animationDelay: `${c.d}s` }}
          />
        ))}

      {/* Kepala: zona dan kedalaman */}
      <header className="relative z-10 flex items-start justify-between px-6 pt-8">
        <div>
          <AnimatePresence mode="wait">
            <motion.p
              key={zona.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="text-xs font-bold tracking-[0.3em] text-laut-muda"
            >
              {zona.nama.toUpperCase()}
            </motion.p>
          </AnimatePresence>
          <p className="mt-1 text-4xl font-extrabold tabular-nums">
            {formatMeter(meter)} <span className="text-xl font-semibold text-buih/70">m</span>
          </p>
          <p className="mt-1 max-w-[14rem] text-sm text-buih/70">{zona.pesan}</p>
        </div>
        <div className="text-right text-sm text-buih/70">
          <p>Distraksi</p>
          <p className="text-2xl font-bold tabular-nums text-buih">{distraksi}</p>
          {cepat && <p className="mt-2 rounded-full bg-koral/20 px-2 py-0.5 text-xs text-koral">Mode uji ×60</p>}
        </div>
      </header>

      {/* Meter kedalaman vertikal */}
      <div aria-hidden className="absolute bottom-40 right-6 top-48 z-10 w-1.5 rounded-full bg-white/15">
        <motion.div
          className="absolute -left-1.5 h-4 w-4 rounded-full border-2 border-buih bg-laut-muda shadow-[0_0_12px_rgb(125_211_252/0.8)]"
          animate={{ top: `calc(${posisiPenanda * 100}% - 8px)` }}
          transition={{ duration: 1, ease: "linear" }}
        />
      </div>

      {/* Timer */}
      <main className="relative z-10 flex flex-1 items-center justify-center">
        <div className="relative h-64 w-64">
          <svg viewBox="0 0 240 240" className="h-full w-full -rotate-90">
            <circle cx="120" cy="120" r={R} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="10" />
            <circle
              cx="120"
              cy="120"
              r={R}
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={KELILING}
              strokeDashoffset={KELILING * (1 - progres)}
              style={{ transition: "stroke-dashoffset 0.5s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-5xl font-extrabold tabular-nums" aria-live="off">
              {formatMenitDetik(sisa)}
            </p>
            <p className="mt-1 text-sm text-buih/70">{jeda ? "Dijeda" : "tersisa"}</p>
          </div>
        </div>
      </main>

      {/* Tombol */}
      <footer className="relative z-10 flex gap-3 px-6 pb-10">
        <Button varian="kedua" onClick={onJeda} className="flex-1">
          {jeda ? <Play size={18} aria-hidden /> : <Pause size={18} aria-hidden />}
          {jeda ? "Lanjut" : "Jeda"}
        </Button>
        <Button varian="kedua" onClick={onSelesai} className="flex-1">
          <ArrowUpToLine size={18} aria-hidden /> Selesai
        </Button>
      </footer>

      {/* Pesan saat kembali setelah meninggalkan tab */}
      <AnimatePresence>
        {naik && (
          <motion.div
            role="status"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            className="absolute inset-x-6 top-1/3 z-20 rounded-2xl border border-koral/40 bg-palung/85 p-5 text-center shadow-2xl backdrop-blur"
          >
            <p className="text-3xl" aria-hidden>
              🫧
            </p>
            <p className="mt-2 text-lg font-bold">Kamu naik ke permukaan</p>
            <p className="mt-1 text-sm text-buih/75">
              Waktu saat tab ditinggalkan tidak dihitung. Tarik napas, lalu lanjutkan menyelam.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
