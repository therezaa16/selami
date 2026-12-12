import Bubbles from "@/components/laut/Bubbles";
import { ButtonLink } from "@/components/ui/Button";

export default function TidakDitemukan() {
  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-b from-malam to-palung px-5 text-center">
      <Bubbles />
      <div className="relative space-y-4">
        <p className="text-xs font-bold tracking-[0.3em] text-laut-muda">404 · KEDALAMAN TIDAK DIKENAL</p>
        <h1 className="text-4xl font-extrabold">Kamu menyelam terlalu jauh</h1>
        <p className="mx-auto max-w-sm text-buih/70">Halaman yang kamu cari tidak ada di laut ini.</p>
        <div className="flex justify-center pt-2">
          <ButtonLink href="/">Kembali ke permukaan</ButtonLink>
        </div>
      </div>
    </main>
  );
}
