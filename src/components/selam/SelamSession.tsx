"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowDown, Waves, Wind } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import CheckinModal, { type NilaiCheckin } from "@/components/selam/CheckinModal";
import DepthScene from "@/components/selam/DepthScene";
import { formatMeter, kedalamanMeter, targetZona, zonaDari } from "@/lib/zones";

/*
  Alur Sesi Selam:
  siap -> cek-awal -> menyelam (<-> jeda / naik saat tab ditinggal) -> cek-akhir -> selesai
*/
type Fase = "siap" | "cek-awal" | "menyelam" | "cek-akhir" | "selesai";

const PILIHAN_DURASI = [15, 25, 50];
const MINIMAL_DETIK_SELESAI = 60; // di bawah 1 menit fokus dianggap dibatalkan

type Pelacak = {
  mulai: number; // waktu mulai (ms)
  tersembunyiMs: number; // total waktu tab ditinggalkan
  tersembunyiSejak: number | null;
  jedaMs: number; // total waktu dijeda
  jedaSejak: number | null;
  distraksi: number;
};

type Hasil = {
  fokusDetik: number;
  distraksi: number;
  pre: NilaiCheckin;
  post: NilaiCheckin | null;
};

export default function SelamSession({ userId, cepat }: { userId: string; cepat: boolean }) {
  const [supabase] = useState(() => createClient());
  const kecepatan = cepat ? 60 : 1; // mode uji: 1 detik nyata = 1 menit sesi

  const [fase, setFase] = useState<Fase>("siap");
  const [durasi, setDurasi] = useState(25);
  const [sesiId, setSesiId] = useState<string | null>(null);
  const [fokusDetik, setFokusDetik] = useState(0);
  const [distraksi, setDistraksi] = useState(0);
  const [jeda, setJeda] = useState(false);
  const [naik, setNaik] = useState(false);
  const [menyimpan, setMenyimpan] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pesan, setPesan] = useState<string | null>(null);
  const [preCheckin, setPreCheckin] = useState<NilaiCheckin | null>(null);
  const [hasil, setHasil] = useState<Hasil | null>(null);

  const pelacak = useRef<Pelacak | null>(null);
  const faseRef = useRef<Fase>("siap");
  const sesiRef = useRef<string | null>(null);
  const sedangMengakhiri = useRef(false);
  const timerNaik = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    faseRef.current = fase;
  }, [fase]);
  useEffect(() => {
    sesiRef.current = sesiId;
  }, [sesiId]);

  /** Hitung detik fokus dari jam, bukan dari jumlah tick, supaya tetap akurat. */
  const hitungFokus = useCallback(
    (sekarang: number) => {
      const p = pelacak.current;
      if (!p) return 0;
      const tersembunyi = p.tersembunyiMs + (p.tersembunyiSejak ? sekarang - p.tersembunyiSejak : 0);
      const dijeda = p.jedaMs + (p.jedaSejak ? sekarang - p.jedaSejak : 0);
      const efektifMs = Math.max(0, sekarang - p.mulai - tersembunyi - dijeda);
      return (efektifMs / 1000) * kecepatan;
    },
    [kecepatan]
  );

  /** Akhiri penyelaman: simpan ke database, lalu lanjut ke cek akhir. */
  const akhiriPenyelaman = useCallback(async () => {
    if (sedangMengakhiri.current || !pelacak.current || !sesiRef.current) return;
    sedangMengakhiri.current = true;

    const detik = Math.min(Math.round(hitungFokus(Date.now())), durasi * 60);
    const jumlahDistraksi = pelacak.current.distraksi;
    const status = detik >= MINIMAL_DETIK_SELESAI ? "done" : "abandoned";

    const { error } = await supabase
      .from("dive_sessions")
      .update({
        focused_seconds: detik,
        distraction_count: jumlahDistraksi,
        status,
        ended_at: new Date().toISOString(),
      })
      .eq("id", sesiRef.current);

    pelacak.current = null;
    setFokusDetik(detik);
    setDistraksi(jumlahDistraksi);
    setJeda(false);
    sedangMengakhiri.current = false;

    if (error) {
      setPesan(`Sesi gagal disimpan: ${error.message}`);
      setSesiId(null);
      setFase("siap");
      return;
    }

    if (status === "abandoned") {
      setPesan("Penyelaman kurang dari 1 menit, jadi tidak dihitung. Coba lagi saat kamu siap.");
      setSesiId(null);
      setFase("siap");
      return;
    }

    setHasil({ fokusDetik: detik, distraksi: jumlahDistraksi, pre: preCheckin!, post: null });
    setFase("cek-akhir");
  }, [durasi, hitungFokus, preCheckin, supabase]);

  // Tick timer setiap 250 ms selama menyelam
  useEffect(() => {
    if (fase !== "menyelam") return;
    const id = setInterval(() => {
      const detik = hitungFokus(Date.now());
      setFokusDetik(detik);
      if (detik >= durasi * 60) void akhiriPenyelaman();
    }, 250);
    return () => clearInterval(id);
  }, [fase, durasi, hitungFokus, akhiriPenyelaman]);

  // Deteksi distraksi: tab disembunyikan / pindah aplikasi
  useEffect(() => {
    function saatVisibilitasBerubah() {
      const p = pelacak.current;
      if (faseRef.current !== "menyelam" || !p || p.jedaSejak) return;
      const sekarang = Date.now();
      if (document.hidden) {
        p.tersembunyiSejak = sekarang;
        p.distraksi += 1;
        setDistraksi(p.distraksi);
      } else if (p.tersembunyiSejak) {
        p.tersembunyiMs += sekarang - p.tersembunyiSejak;
        p.tersembunyiSejak = null;
        setNaik(true);
        if (timerNaik.current) clearTimeout(timerNaik.current);
        timerNaik.current = setTimeout(() => setNaik(false), 3000);
      }
    }
    document.addEventListener("visibilitychange", saatVisibilitasBerubah);
    return () => document.removeEventListener("visibilitychange", saatVisibilitasBerubah);
  }, []);

  // Jika halaman ditutup di tengah sesi, tandai sesi sebagai dibatalkan
  useEffect(() => {
    return () => {
      if (timerNaik.current) clearTimeout(timerNaik.current);
      if (sesiRef.current && faseRef.current === "menyelam") {
        void supabase
          .from("dive_sessions")
          .update({ status: "abandoned", ended_at: new Date().toISOString() })
          .eq("id", sesiRef.current);
      }
    };
  }, [supabase]);

  /** Cek awal selesai: buat sesi di database, lalu mulai menyelam. */
  async function mulaiSesi(nilai: NilaiCheckin) {
    setMenyimpan(true);
    setError(null);

    const { data: sesi, error: errSesi } = await supabase
      .from("dive_sessions")
      .insert({ user_id: userId, planned_minutes: durasi })
      .select("id")
      .single();

    if (errSesi || !sesi) {
      setMenyimpan(false);
      return setError(`Gagal memulai sesi: ${errSesi?.message ?? "tidak diketahui"}`);
    }

    const { error: errCek } = await supabase
      .from("checkins")
      .insert({ user_id: userId, session_id: sesi.id, kind: "pre", ...nilai });

    setMenyimpan(false);
    if (errCek) return setError(`Gagal menyimpan cek oksigen: ${errCek.message}`);

    pelacak.current = {
      mulai: Date.now(),
      tersembunyiMs: 0,
      tersembunyiSejak: null,
      jedaMs: 0,
      jedaSejak: null,
      distraksi: 0,
    };
    setPreCheckin(nilai);
    setSesiId(sesi.id);
    setFokusDetik(0);
    setDistraksi(0);
    setJeda(false);
    setPesan(null);
    setFase("menyelam");
  }

  function toggleJeda() {
    const p = pelacak.current;
    if (!p) return;
    const sekarang = Date.now();
    if (p.jedaSejak) {
      p.jedaMs += sekarang - p.jedaSejak;
      p.jedaSejak = null;
      setJeda(false);
    } else {
      p.jedaSejak = sekarang;
      setJeda(true);
    }
  }

  /** Cek akhir: simpan, lalu tampilkan ringkasan. */
  async function simpanCekAkhir(nilai: NilaiCheckin) {
    if (!sesiId) return;
    setMenyimpan(true);
    setError(null);
    const { error } = await supabase
      .from("checkins")
      .insert({ user_id: userId, session_id: sesiId, kind: "post", ...nilai });
    setMenyimpan(false);
    if (error) return setError(`Gagal menyimpan cek oksigen: ${error.message}`);

    setHasil((h) => (h ? { ...h, post: nilai } : h));
    setFase("selesai");
  }

  function selamLagi() {
    setFase("siap");
    setSesiId(null);
    setHasil(null);
    setPreCheckin(null);
    setFokusDetik(0);
    setDistraksi(0);
    setError(null);
    setPesan(null);
  }

  // ===== Tampilan =====

  if (fase === "menyelam") {
    return (
      <DepthScene
        fokusDetik={fokusDetik}
        durasiMenit={durasi}
        distraksi={distraksi}
        jeda={jeda}
        naik={naik}
        cepat={cepat}
        onJeda={toggleJeda}
        onSelesai={() => void akhiriPenyelaman()}
      />
    );
  }

  if (fase === "selesai" && hasil) {
    return <Ringkasan hasil={hasil} onSelamLagi={selamLagi} />;
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">SESI SELAM</p>
        <h1 className="text-3xl font-bold">Seberapa dalam kamu ingin menyelam?</h1>
        <p className="text-buih/70">Pilih durasi fokus. Semakin lama fokus, semakin dalam penyelamanmu.</p>
      </div>

      {pesan && (
        <p role="status" className="rounded-xl bg-koral/15 px-4 py-3 text-sm text-koral">
          {pesan}
        </p>
      )}

      <div className="grid gap-3" role="radiogroup" aria-label="Durasi fokus">
        {PILIHAN_DURASI.map((m) => {
          const aktif = durasi === m;
          const zona = targetZona(m);
          return (
            <button
              key={m}
              type="button"
              role="radio"
              aria-checked={aktif}
              onClick={() => setDurasi(m)}
              className={`flex items-center justify-between rounded-2xl border p-4 text-left transition ${
                aktif
                  ? "border-laut-muda bg-laut/20 shadow-lg shadow-laut/20"
                  : "border-white/10 bg-white/5 hover:border-white/25"
              }`}
            >
              <span>
                <span className="block text-2xl font-extrabold">{m} menit</span>
                <span className="text-sm text-buih/70">
                  Sampai {zona.nama} · {formatMeter(kedalamanMeter(m))} m
                </span>
              </span>
              <span
                aria-hidden
                className={`h-5 w-5 rounded-full border-2 ${aktif ? "border-laut-muda bg-laut-muda" : "border-white/30"}`}
              />
            </button>
          );
        })}
      </div>

      <Card className="text-sm text-buih/75">
        Selama menyelam, jangan pindah tab atau aplikasi. Kalau kamu pergi, penyelam akan naik ke
        permukaan dan distraksi tercatat.
      </Card>

      <Button onClick={() => setFase("cek-awal")} className="w-full">
        <ArrowDown size={18} aria-hidden /> Mulai Selam {durasi} menit
      </Button>

      {cepat && (
        <p className="text-center text-xs text-koral">Mode uji aktif: 1 detik = 1 menit.</p>
      )}

      {fase === "cek-awal" && (
        <CheckinModal
          jenis="pre"
          menyimpan={menyimpan}
          error={error}
          onKirim={mulaiSesi}
          onBatal={() => {
            setError(null);
            setFase("siap");
          }}
        />
      )}
      {fase === "cek-akhir" && (
        <CheckinModal jenis="post" menyimpan={menyimpan} error={error} onKirim={simpanCekAkhir} />
      )}
    </div>
  );
}

function Ringkasan({ hasil, onSelamLagi }: { hasil: Hasil; onSelamLagi: () => void }) {
  const menit = hasil.fokusDetik / 60;
  const zona = zonaDari(menit);
  const meter = kedalamanMeter(menit);
  const stresAwal = hasil.pre.stress;
  const stresAkhir = hasil.post?.stress ?? stresAwal;
  const selisih = stresAwal - stresAkhir;

  const pesanStres =
    selisih > 0
      ? `Stresmu turun ${selisih} tingkat. Kerja bagus!`
      : selisih < 0
        ? "Stresmu naik setelah sesi ini. Coba latihan Napas Dalam sebentar."
        : "Tingkat stresmu stabil.";

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">KEMBALI KE PERMUKAAN</p>
        <h1 className="text-3xl font-bold">
          Kamu menyelam sampai {formatMeter(meter)} m
        </h1>
        <p className="text-buih/70">Zona terdalam: {zona.nama}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <Card>
          <p className="text-sm text-buih/60">Waktu fokus</p>
          <p className="text-3xl font-extrabold tabular-nums">{Math.round(menit)}<span className="text-base font-semibold text-buih/70"> menit</span></p>
        </Card>
        <Card>
          <p className="text-sm text-buih/60">Distraksi</p>
          <p className="text-3xl font-extrabold tabular-nums">{hasil.distraksi}<span className="text-base font-semibold text-buih/70"> kali</span></p>
        </Card>
      </div>

      <Card className="space-y-2">
        <p className="text-sm text-buih/60">Stres sebelum → sesudah</p>
        <p className="text-3xl font-extrabold tabular-nums">
          {stresAwal} <span className="text-buih/50">→</span>{" "}
          <span className={selisih > 0 ? "text-emerald-300" : selisih < 0 ? "text-koral" : ""}>{stresAkhir}</span>
          <span className="text-base font-semibold text-buih/60"> / 5</span>
        </p>
        <p className="text-sm text-buih/75">{pesanStres}</p>
      </Card>

      <div className="flex flex-col gap-3">
        <ButtonLink href="/napas" className="w-full">
          <Wind size={18} aria-hidden /> Latihan Napas Dalam
        </ButtonLink>
        <Button varian="kedua" onClick={onSelamLagi} className="w-full">
          <Waves size={18} aria-hidden /> Menyelam lagi
        </Button>
        <Link href="/dashboard" className="text-center text-sm text-buih/70 hover:text-buih">
          Kembali ke Dek Kapal
        </Link>
      </div>
    </div>
  );
}
