import { Card } from "@/components/ui/Card";

// Penanda sementara untuk halaman yang dibangun di tahap berikutnya
export default function SegeraHadir({ judul, label, tahap }: { judul: string; label: string; tahap: string }) {
  return (
    <div className="space-y-6">
      <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">{label}</p>
      <h1 className="text-3xl font-bold">{judul}</h1>
      <Card>
        <p className="text-buih/80">Halaman ini sedang dibangun ({tahap}).</p>
      </Card>
    </div>
  );
}
