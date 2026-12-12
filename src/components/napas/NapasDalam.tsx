"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Play, Square, Waves } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

// Napas kotak (box breathing): 4 fase x 4 detik = 16 detik per siklus
const DETIK_PER_FASE = 4;
const FASE = [
  { nama: "Tarik napas", petunjuk: "Hirup perlahan lewat hidung", skala: 1.55 },
  { nama: "Tahan", petunjuk: "Tahan napasmu dengan tenang", skala: 1.55 },
  { nama: "Hembuskan", petunjuk: "Keluarkan perlahan lewat mulut", skala: 1 },
  { nama: "Tahan", petunjuk: "Biarkan paru-paru kosong sejenak", skala: 1 },
];
const DETIK_PER_SIKLUS = DETIK_PER_FASE * FASE.length;
const PILIHAN_MENIT = [1, 2, 3];

type Status = "siap" | "berjalan" | "selesai";

export default function NapasDalam() {
  const [status, setStatus] = useState<Status>("siap");
  const [menit, setMenit] = useState(2);
  const [detik, setDetik] = useState(0);

  const totalDetik = menit * 60;

  useEffect(() => {
    if (status !== "berjalan") return;
    const id = setInterval(() => {
      setDetik((d) => {
        const berikut = d + 1;
        if (berikut >= totalDetik) setStatus("selesai");
        return berikut;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [status, totalDetik]);

  const indeksFase = Math.floor(detik / DETIK_PER_FASE) % FASE.length;
  const fase = FASE[indeksFase];
  const sisaFase = DETIK_PER_FASE - (detik % DETIK_PER_FASE);
  const siklusSelesai = Math.floor(detik / DETIK_PER_SIKLUS);
  const sisaTotal = Math.max(0, totalDetik - detik);

  function mulai() {
    setDetik(0);
    setStatus("berjalan");
  }

  if (status === "selesai") {
    return (
      <div className="space-y-6">
        <div className="space-y-1">
          <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">NAPAS DALAM</p>
          <h1 className="text-3xl font-bold">Napasmu kembali tenang</h1>
          <p className="text-buih/70">
            Kamu menyelesaikan {Math.max(1, siklusSelesai)} siklus napas kotak dalam {menit} menit.
          </p>
        </div>
        <Card className="text-sm text-buih/80">
          Napas kotak membantu memperlambat napas dan membuat tubuh lebih rileks. Ulangi kapan pun
          kamu merasa arus stres mulai menguat.
        </Card>
        <div className="flex flex-col gap-3">
          <ButtonLink href="/selam" className="w-full">
            <Waves size={18} aria-hidden /> Lanjut menyelam
          </ButtonLink>
          <Button varian="kedua" onClick={() => setStatus("siap")} className="w-full">
            Ulangi latihan
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">NAPAS DALAM</p>
        <h1 className="text-3xl font-bold">Napas kotak 4-4-4-4</h1>
        <p className="text-buih/70">Ikuti gelembung: membesar saat menarik napas, mengecil saat menghembuskan.</p>
      </div>

      {/* Gelembung napas */}
      <div className="relative mx-auto grid h-72 w-72 place-items-center">
        <motion.div
          aria-hidden
          className="absolute h-40 w-40 rounded-full bg-[radial-gradient(circle_at_35%_30%,rgb(255_255_255/0.55),rgb(125_211_252/0.35)_45%,rgb(14_165_233/0.15)_75%)] shadow-[0_0_60px_rgb(125_211_252/0.35)] ring-1 ring-white/30"
          animate={{ scale: status === "berjalan" ? fase.skala : 1 }}
          transition={{ duration: DETIK_PER_FASE, ease: "easeInOut" }}
        />
        <div className="relative text-center" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.p
              key={status === "berjalan" ? `${indeksFase}-${siklusSelesai}` : "siap"}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="text-2xl font-bold"
            >
              {status === "berjalan" ? fase.nama : "Siap?"}
            </motion.p>
          </AnimatePresence>
          {status === "berjalan" && <p className="text-4xl font-extrabold tabular-nums">{sisaFase}</p>}
        </div>
      </div>

      {status === "berjalan" ? (
        <>
          <p className="text-center text-sm text-buih/75">{fase.petunjuk}</p>
          <div className="flex items-center justify-between text-sm text-buih/70">
            <span>Siklus ke-{siklusSelesai + 1}</span>
            <span className="tabular-nums">
              Sisa {Math.floor(sisaTotal / 60)}:{String(sisaTotal % 60).padStart(2, "0")}
            </span>
          </div>
          <Button varian="kedua" onClick={() => setStatus("siap")} className="w-full">
            <Square size={16} aria-hidden /> Berhenti
          </Button>
        </>
      ) : (
        <>
          <div className="grid grid-cols-3 gap-2" role="radiogroup" aria-label="Durasi latihan">
            {PILIHAN_MENIT.map((m) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={menit === m}
                onClick={() => setMenit(m)}
                className={`min-h-11 rounded-2xl border font-semibold transition ${
                  menit === m
                    ? "border-laut-muda bg-laut/20 text-buih"
                    : "border-white/10 bg-white/5 text-buih/70 hover:border-white/25"
                }`}
              >
                {m} menit
              </button>
            ))}
          </div>
          <Button onClick={mulai} className="w-full">
            <Play size={18} aria-hidden /> Mulai latihan
          </Button>
        </>
      )}
    </div>
  );
}
