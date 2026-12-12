"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

// Menghapus semua sesi milik pengguna. Check-in ikut terhapus otomatis (on delete cascade).
export default function HapusData({ userId }: { userId: string }) {
  const router = useRouter();
  const [konfirmasi, setKonfirmasi] = useState(false);
  const [menghapus, setMenghapus] = useState(false);
  const [pesan, setPesan] = useState<string | null>(null);

  async function hapus() {
    setMenghapus(true);
    setPesan(null);
    const supabase = createClient();
    const sesi = await supabase.from("dive_sessions").delete().eq("user_id", userId);
    // Jaga-jaga: hapus check-in yang tidak terkait sesi
    const cek = await supabase.from("checkins").delete().eq("user_id", userId);
    setMenghapus(false);
    setKonfirmasi(false);

    const error = sesi.error ?? cek.error;
    if (error) return setPesan(`Gagal menghapus: ${error.message}`);
    setPesan("Semua data penyelaman dan check-in sudah dihapus.");
    router.refresh();
  }

  return (
    <Card className="space-y-3">
      <p className="font-semibold">Data kamu, kendali kamu</p>
      <p className="text-sm text-buih/70">
        Hapus semua riwayat penyelaman dan Cek Oksigen. Akunmu tetap ada. Tindakan ini tidak bisa dibatalkan.
      </p>

      {pesan && (
        <p role="status" className="rounded-xl bg-white/10 px-3 py-2 text-sm">
          {pesan}
        </p>
      )}

      {konfirmasi ? (
        <div className="space-y-2 rounded-xl border border-koral/40 bg-koral/10 p-3">
          <p className="text-sm font-semibold text-koral">Yakin ingin menghapus semua data?</p>
          <div className="flex gap-2">
            <Button onClick={hapus} disabled={menghapus} className="flex-1">
              {menghapus ? "Menghapus..." : "Ya, hapus"}
            </Button>
            <Button varian="kedua" onClick={() => setKonfirmasi(false)} disabled={menghapus} className="flex-1">
              Batal
            </Button>
          </div>
        </div>
      ) : (
        <Button varian="kedua" onClick={() => setKonfirmasi(true)} className="w-full text-koral">
          <Trash2 size={16} aria-hidden /> Hapus semua data saya
        </Button>
      )}
    </Card>
  );
}
