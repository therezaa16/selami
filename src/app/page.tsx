import Link from "next/link";
import {
  ArrowRight,
  ChartLine,
  Gauge,
  ShieldCheck,
  Waves,
  Wind,
} from "lucide-react";
import Bubbles from "@/components/laut/Bubbles";
import HeroPreview from "@/components/laut/HeroPreview";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const SUMBER_INAMHS =
  "https://ugm.ac.id/id/berita/23086-hasil-survei-i-namhs-satu-dari-tiga-remaja-indonesia-memiliki-masalah-kesehatan-mental/";

const FITUR = [
  {
    ikon: Waves,
    judul: "Sesi Selam",
    isi: "Fokus 15, 25, atau 50 menit. Semakin lama fokus, semakin dalam kamu menyelam. Membuka tab lain membuatmu naik ke permukaan.",
  },
  {
    ikon: Gauge,
    judul: "Cek Oksigen",
    isi: "Check-in 10 detik untuk mood, stres, dan energi, sebelum dan sesudah menyelam.",
  },
  {
    ikon: Wind,
    judul: "Napas Dalam",
    isi: "Latihan napas kotak 4-4-4-4 dengan gelembung yang memandu tarikan dan hembusan napasmu.",
  },
  {
    ikon: ChartLine,
    judul: "Laporan Arus",
    isi: "Lihat menit fokus, perubahan stres, dan distraksi selama 7 hari. Dapatkan peringatan saat arus stres menguat.",
  },
];

const LANGKAH = [
  {
    no: "1",
    judul: "Cek oksigen",
    isi: "Catat mood dan stresmu sebelum mulai.",
  },
  {
    no: "2",
    judul: "Menyelam",
    isi: "Fokus pada satu pekerjaan sampai waktu habis.",
  },
  {
    no: "3",
    judul: "Naik dan bernapas",
    isi: "Lihat perubahan stresmu, lalu tarik napas dalam.",
  },
];

function PenandaKedalaman({ meter }: { meter: string }) {
  return (
    <p className="mb-4 flex items-center gap-3 text-xs font-bold tracking-[0.3em] text-laut-muda/80">
      <span className="h-px w-8 bg-laut-muda/50" aria-hidden />
      {meter}
    </p>
  );
}

export default function Home() {
  return (
    <div className="bg-gradient-to-b from-laut via-malam to-palung">
      {/* Navigasi atas */}
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-lg font-extrabold tracking-[0.3em]">
            SELAMI
          </Link>
          <ButtonLink
            href="/login"
            varian="kedua"
            className="min-h-10 px-4 text-sm"
          >
            Masuk
          </ButtonLink>
        </div>
      </header>

      {/* Hero: permukaan laut */}
      <section className="relative flex min-h-[92svh] items-center overflow-hidden">
        <Bubbles />
        <div
          aria-hidden
          className="pointer-events-none absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-laut-muda/30 blur-3xl"
        />
        <div className="relative mx-auto grid w-full max-w-5xl items-center gap-12 px-5 pt-20 lg:grid-cols-[1fr_auto]">
          <div>
            <PenandaKedalaman meter="0 M · PERMUKAAN" />
            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">
              Selami fokusmu, jaga napasmu.
            </h1>
            <p className="mt-5 max-w-xl text-lg text-buih/85">
              SELAMI mengubah setiap sesi fokus menjadi penyelaman ke laut
              dalam, sekaligus membantumu mengenali stres sebelum menumpuk.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/daftar">
                Mulai Menyelam <ArrowRight size={18} aria-hidden />
              </ButtonLink>
              <ButtonLink href="#fitur" varian="kedua">
                Lihat cara kerjanya
              </ButtonLink>
            </div>
          </div>
          <HeroPreview />
        </div>
      </section>

      {/* Masalah: zona senja */}
      <section className="mx-auto max-w-5xl px-5 py-20">
        <PenandaKedalaman meter="200 M · ZONA SENJA" />
        <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
          Banyak yang tenggelam dalam tekanan, sedikit yang meminta bantuan.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <Card>
            <p className="text-5xl font-extrabold text-laut-muda">1 dari 3</p>
            <p className="mt-2 text-buih/80">
              remaja Indonesia usia 10–17 tahun mengalami masalah kesehatan
              mental dalam 12 bulan terakhir.
            </p>
          </Card>
          <Card>
            <p className="text-5xl font-extrabold text-koral">2,6%</p>
            <p className="mt-2 text-buih/80">
              dari mereka yang menggunakan layanan kesehatan mental atau
              konseling.
            </p>
          </Card>
        </div>
        <p className="mt-4 text-sm text-buih/60">
          Sumber:{" "}
          <a
            href={SUMBER_INAMHS}
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-buih"
          >
            Survei I-NAMHS 2022 (UGM)
          </a>
        </p>
      </section>

      {/* Fitur: zona tengah malam */}
      <section id="fitur" className="mx-auto max-w-5xl scroll-mt-10 px-5 py-20">
        <PenandaKedalaman meter="1.000 M · ZONA TENGAH MALAM" />
        <h2 className="max-w-2xl text-3xl font-bold sm:text-4xl">
          Empat alat untuk menyelam lebih dalam.
        </h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {FITUR.map(({ ikon: Ikon, judul, isi }) => (
            <Card
              key={judul}
              className="transition hover:-translate-y-1 hover:border-laut-muda/40"
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-laut/20 text-laut-muda">
                <Ikon size={22} aria-hidden />
              </span>
              <h3 className="mt-4 text-xl font-bold">{judul}</h3>
              <p className="mt-2 text-buih/75">{isi}</p>
            </Card>
          ))}
        </div>

        <ol className="mt-12 grid gap-4 sm:grid-cols-3">
          {LANGKAH.map((l) => (
            <li key={l.no} className="flex gap-4">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-laut-muda/40 font-bold text-laut-muda">
                {l.no}
              </span>
              <div>
                <p className="font-semibold">{l.judul}</p>
                <p className="text-sm text-buih/70">{l.isi}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Penutup: palung */}
      <section className="relative overflow-hidden px-5 py-24">
        <div className="mx-auto max-w-3xl text-center">
          <PenandaKedalaman meter="4.000 M · PALUNG" />
          <h2 className="text-3xl font-bold sm:text-4xl">
            Siap menyelam lebih dalam?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-buih/75">
            Mendukung SDG 3: Good Health and Well-being. Gratis dan bisa dipakai
            langsung dari browser HP.
          </p>
          <div className="mt-8 flex justify-center">
            <ButtonLink href="/daftar">
              Buat Akun Gratis <ArrowRight size={18} aria-hidden />
            </ButtonLink>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-5 py-8">
        <div className="mx-auto flex max-w-5xl flex-col gap-3 text-sm text-buih/60 sm:flex-row sm:items-start sm:justify-between">
          <p className="flex max-w-xl gap-2">
            <ShieldCheck size={18} className="mt-0.5 shrink-0" aria-hidden />
            SELAMI bukan alat diagnosis. Data mood dan stresmu hanya bisa
            dilihat olehmu sendiri.
          </p>
          <p>© 2026 SELAMI</p>
        </div>
      </footer>
    </div>
  );
}
