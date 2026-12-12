import Link from "next/link";
import { TriangleAlert, Wind } from "lucide-react";

export default function ArusKuatBanner() {
  return (
    <div role="alert" className="rounded-2xl border border-koral/40 bg-koral/10 p-5">
      <p className="flex items-center gap-2 font-bold text-koral">
        <TriangleAlert size={20} aria-hidden /> Arus Kuat terdeteksi
      </p>
      <p className="mt-2 text-sm text-buih/80">
        Beberapa check-in terakhirmu menunjukkan stres yang tinggi. Beri dirimu jeda sejenak.
      </p>
      <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold">
        <Link href="/napas" className="inline-flex items-center gap-1.5 text-laut-muda hover:underline">
          <Wind size={16} aria-hidden /> Latihan Napas Dalam
        </Link>
        <Link href="/profil#bantuan" className="text-buih/80 hover:underline">
          Butuh bantuan?
        </Link>
      </div>
    </div>
  );
}
