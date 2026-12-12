import { TrendingDown, TrendingUp, Minus, Waves } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import ArusKuatBanner from "@/components/dek/ArusKuatBanner";
import { GrafikDistraksi, GrafikFokus, GrafikStres } from "@/components/laporan/GrafikLaporan";
import type { RingkasanLaporan } from "@/lib/laporan";
import { formatMeter, kedalamanMeter } from "@/lib/zones";

function angka(n: number | null) {
  return n === null ? "–" : n.toLocaleString("id-ID");
}

function KartuDampak({ sebelum, sesudah }: { sebelum: number | null; sesudah: number | null }) {
  if (sebelum === null || sesudah === null) {
    return (
      <Card className="text-sm text-buih/75">
        Isi Cek Oksigen sebelum dan sesudah menyelam untuk melihat dampak sesi pada tingkat stresmu.
      </Card>
    );
  }

  const selisih = Math.round((sebelum - sesudah) * 10) / 10;
  const turun = selisih > 0;
  const naik = selisih < 0;
  const Ikon = turun ? TrendingDown : naik ? TrendingUp : Minus;

  return (
    <Card className={turun ? "border-emerald-300/30" : naik ? "border-koral/30" : ""}>
      <p className="text-sm text-buih/60">Dampak menyelam pada stres (7 hari)</p>
      <p className="mt-1 flex items-center gap-3 text-3xl font-extrabold tabular-nums">
        <span className="text-koral">{angka(sebelum)}</span>
        <span className="text-buih/40">→</span>
        <span className="text-emerald-300">{angka(sesudah)}</span>
        <Ikon size={28} className={turun ? "text-emerald-300" : naik ? "text-koral" : "text-buih/60"} aria-hidden />
      </p>
      <p className="mt-2 text-sm text-buih/80">
        {turun
          ? `Rata-rata stresmu turun ${angka(selisih)} tingkat setelah menyelam.`
          : naik
            ? "Rata-rata stresmu naik setelah menyelam. Coba sesi yang lebih pendek dan tutup dengan Napas Dalam."
            : "Rata-rata stresmu stabil sebelum dan sesudah menyelam."}
      </p>
    </Card>
  );
}

export default function LaporanView({
  data,
  target,
  peringatanArus,
}: {
  data: RingkasanLaporan;
  target: number;
  peringatanArus: boolean;
}) {
  const kosong = data.totalSesi === 0;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">LAPORAN ARUS</p>
        <h1 className="text-3xl font-bold">7 hari terakhir</h1>
        <p className="text-buih/70">Lihat pola fokus dan stresmu dari minggu ini.</p>
      </div>

      {peringatanArus && <ArusKuatBanner />}

      {kosong ? (
        <Card className="space-y-4 text-center">
          <p className="font-semibold">Belum ada data minggu ini</p>
          <p className="text-sm text-buih/70">
            Laporan akan terisi setelah kamu menyelesaikan sesi selam dan mengisi Cek Oksigen.
          </p>
          <ButtonLink href="/selam" className="w-full">
            <Waves size={18} aria-hidden /> Mulai Selam
          </ButtonLink>
        </Card>
      ) : (
        <>
          <div className="grid grid-cols-2 gap-3">
            <Card>
              <p className="text-sm text-buih/60">Total fokus</p>
              <p className="text-3xl font-extrabold tabular-nums">
                {data.totalMenit}
                <span className="text-base font-semibold text-buih/70"> menit</span>
              </p>
            </Card>
            <Card>
              <p className="text-sm text-buih/60">Sesi selesai</p>
              <p className="text-3xl font-extrabold tabular-nums">{data.totalSesi}</p>
            </Card>
            <Card>
              <p className="text-sm text-buih/60">Penyelaman terdalam</p>
              <p className="text-2xl font-extrabold tabular-nums">
                {formatMeter(kedalamanMeter(data.sesiTerlama))}
                <span className="text-base font-semibold text-buih/70"> m</span>
              </p>
            </Card>
            <Card>
              <p className="text-sm text-buih/60">Total distraksi</p>
              <p className="text-3xl font-extrabold tabular-nums">{data.totalDistraksi}</p>
            </Card>
          </div>

          <KartuDampak sebelum={data.rataStresSebelum} sesudah={data.rataStresSesudah} />

          <GrafikFokus data={data.harian} target={target} />
          <GrafikStres data={data.harian} />
          <GrafikDistraksi data={data.harian} />
        </>
      )}
    </div>
  );
}
