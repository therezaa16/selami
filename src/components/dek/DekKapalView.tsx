import { Waves, Wind } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";
import ArusKuatBanner from "@/components/dek/ArusKuatBanner";
import CincinProgres from "@/components/dek/CincinProgres";
import { formatMeter, kedalamanMeter, zonaDari } from "@/lib/zones";

export type DataDekKapal = {
  sapaan: string;
  nama: string;
  tanggal: string;
  targetMenit: number;
  menitHariIni: number;
  sesiHariIni: number;
  distraksiHariIni: number;
  rataStresSesudah: number | null; // rata-rata stres setelah sesi hari ini
  peringatanArus: boolean;
  sesiTerakhir: { menit: number; distraksi: number; waktu: string } | null;
};

export default function DekKapalView({ data }: { data: DataDekKapal }) {
  const tercapai = data.menitHariIni >= data.targetMenit;

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">DEK KAPAL</p>
        <h1 className="text-3xl font-bold">
          {data.sapaan}, {data.nama}
        </h1>
        <p className="text-buih/70">{data.tanggal}</p>
      </div>

      {data.peringatanArus && <ArusKuatBanner />}

      <Card className="flex items-center gap-5">
        <CincinProgres nilai={data.menitHariIni} target={data.targetMenit} />
        <div className="space-y-3">
          <p className="text-sm font-semibold">
            {tercapai
              ? "Target hari ini tercapai!"
              : data.menitHariIni === 0
                ? "Belum ada penyelaman hari ini"
                : `${data.targetMenit - data.menitHariIni} menit lagi menuju target`}
          </p>
          <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm">
            <div>
              <dt className="text-buih/60">Sesi</dt>
              <dd className="text-lg font-bold tabular-nums">{data.sesiHariIni}</dd>
            </div>
            <div>
              <dt className="text-buih/60">Distraksi</dt>
              <dd className="text-lg font-bold tabular-nums">{data.distraksiHariIni}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-buih/60">Stres setelah sesi</dt>
              <dd className="text-lg font-bold tabular-nums">
                {data.rataStresSesudah === null ? "–" : `${data.rataStresSesudah.toLocaleString("id-ID")} / 5`}
              </dd>
            </div>
          </dl>
        </div>
      </Card>

      <div className="grid grid-cols-[1fr_auto] gap-3">
        <ButtonLink href="/selam">
          <Waves size={20} aria-hidden /> Mulai Selam
        </ButtonLink>
        <ButtonLink href="/napas" varian="kedua" aria-label="Napas Dalam">
          <Wind size={20} aria-hidden /> Napas
        </ButtonLink>
      </div>

      {data.sesiTerakhir ? (
        <Card>
          <p className="text-sm text-buih/60">Penyelaman terakhir · {data.sesiTerakhir.waktu}</p>
          <p className="mt-1 text-2xl font-bold">
            {formatMeter(kedalamanMeter(data.sesiTerakhir.menit))} m
            <span className="ml-2 text-base font-medium text-buih/70">{zonaDari(data.sesiTerakhir.menit).nama}</span>
          </p>
          <p className="mt-1 text-sm text-buih/70">
            {Math.round(data.sesiTerakhir.menit)} menit fokus · {data.sesiTerakhir.distraksi} distraksi
          </p>
        </Card>
      ) : (
        <Card className="text-center">
          <svg viewBox="0 0 120 80" className="mx-auto h-20 w-32" aria-hidden>
            <path d="M0 30 Q15 22 30 30 T60 30 T90 30 T120 30" fill="none" stroke="#7dd3fc" strokeWidth="2" opacity="0.6" />
            <circle cx="60" cy="52" r="10" fill="#7dd3fc" opacity="0.85" />
            <rect x="52" y="48" width="16" height="7" rx="3" fill="#020617" opacity="0.7" />
            <circle cx="78" cy="40" r="3" fill="none" stroke="#e0f2fe" opacity="0.7" />
            <circle cx="84" cy="30" r="2" fill="none" stroke="#e0f2fe" opacity="0.5" />
          </svg>
          <p className="mt-2 font-semibold">Belum ada penyelaman</p>
          <p className="mt-1 text-sm text-buih/70">Mulai sesi pertamamu dan lihat seberapa dalam kamu bisa fokus.</p>
        </Card>
      )}
    </div>
  );
}
