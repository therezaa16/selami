"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";

export type NilaiCheckin = { mood: number; stress: number; energy: number };

type Skala = {
  kunci: keyof NilaiCheckin;
  judul: string;
  label: [string, string, string, string, string];
  emoji: [string, string, string, string, string];
};

const SKALA: Skala[] = [
  {
    kunci: "mood",
    judul: "Suasana hati",
    label: ["Sangat buruk", "Kurang baik", "Biasa saja", "Baik", "Sangat baik"],
    emoji: ["😞", "😕", "😐", "🙂", "😄"],
  },
  {
    kunci: "stress",
    judul: "Tingkat stres",
    label: ["Sangat tenang", "Tenang", "Sedang", "Tertekan", "Sangat tertekan"],
    emoji: ["😌", "🙂", "😐", "😣", "😫"],
  },
  {
    kunci: "energy",
    judul: "Energi",
    label: ["Sangat lelah", "Lelah", "Cukup", "Bertenaga", "Sangat bertenaga"],
    emoji: ["🪫", "😪", "😐", "💪", "⚡"],
  },
];

type Props = {
  jenis: "pre" | "post";
  menyimpan: boolean;
  error: string | null;
  onKirim: (nilai: NilaiCheckin) => void;
  onBatal?: () => void;
};

export default function CheckinModal({ jenis, menyimpan, error, onKirim, onBatal }: Props) {
  const [nilai, setNilai] = useState<NilaiCheckin>({ mood: 3, stress: 3, energy: 3 });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="judul-cek-oksigen"
      className="fixed inset-0 z-[60] grid place-items-center bg-palung/70 px-5 backdrop-blur-sm"
    >
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="w-full max-w-sm space-y-6 rounded-2xl border border-white/10 bg-malam/90 p-6 shadow-2xl"
      >
        <div className="space-y-1 text-center">
          <p className="text-xs font-bold tracking-[0.3em] text-laut-muda">CEK OKSIGEN</p>
          <h2 id="judul-cek-oksigen" className="text-2xl font-bold">
            {jenis === "pre" ? "Sebelum menyelam" : "Setelah naik ke permukaan"}
          </h2>
          <p className="text-sm text-buih/70">
            {jenis === "pre"
              ? "Bagaimana kondisimu sekarang? Cukup 10 detik."
              : "Bagaimana kondisimu setelah fokus tadi?"}
          </p>
        </div>

        {SKALA.map((s) => {
          const v = nilai[s.kunci];
          return (
            <label key={s.kunci} className="block space-y-2">
              <span className="flex items-center justify-between text-sm">
                <span className="font-semibold">{s.judul}</span>
                <span className="text-buih/80">
                  <span aria-hidden className="mr-1 text-lg">
                    {s.emoji[v - 1]}
                  </span>
                  {s.label[v - 1]}
                </span>
              </span>
              <input
                type="range"
                min={1}
                max={5}
                step={1}
                value={v}
                aria-valuetext={s.label[v - 1]}
                onChange={(e) => setNilai((n) => ({ ...n, [s.kunci]: Number(e.target.value) }))}
                className="w-full cursor-pointer accent-laut-muda"
              />
            </label>
          );
        })}

        {error && (
          <p role="alert" className="rounded-xl bg-koral/15 px-3 py-2 text-sm text-koral">
            {error}
          </p>
        )}

        <div className="flex flex-col gap-2">
          <Button onClick={() => onKirim(nilai)} disabled={menyimpan} className="w-full">
            {menyimpan ? "Menyimpan..." : jenis === "pre" ? "Mulai menyelam" : "Simpan dan lihat hasil"}
          </Button>
          {onBatal && (
            <Button varian="hantu" onClick={onBatal} disabled={menyimpan} className="w-full">
              Batal
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
