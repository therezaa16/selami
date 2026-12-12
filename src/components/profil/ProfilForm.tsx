"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { Check } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";

const PILIHAN_TARGET = [30, 60, 90, 120, 180];

export default function ProfilForm({
  userId,
  namaAwal,
  targetAwal,
}: {
  userId: string;
  namaAwal: string;
  targetAwal: number;
}) {
  const router = useRouter();
  const [nama, setNama] = useState(namaAwal);
  const [target, setTarget] = useState(targetAwal);
  const [menyimpan, setMenyimpan] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; pesan: string } | null>(null);

  const berubah = nama.trim() !== namaAwal || target !== targetAwal;

  async function simpan(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (nama.trim().length < 2) return setStatus({ ok: false, pesan: "Nama minimal 2 huruf." });
    if (nama.trim().length > 40) return setStatus({ ok: false, pesan: "Nama maksimal 40 huruf." });

    setMenyimpan(true);
    setStatus(null);
    const { error } = await createClient()
      .from("profiles")
      .update({ display_name: nama.trim(), daily_goal_minutes: target })
      .eq("id", userId);
    setMenyimpan(false);

    if (error) return setStatus({ ok: false, pesan: `Gagal menyimpan: ${error.message}` });
    setStatus({ ok: true, pesan: "Profil tersimpan." });
    router.refresh();
  }

  return (
    <Card>
      <form onSubmit={simpan} className="space-y-5">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium text-buih/90">Nama panggilan</span>
          <input
            type="text"
            value={nama}
            maxLength={40}
            onChange={(e) => setNama(e.target.value)}
            className="w-full min-h-11 rounded-2xl border border-white/15 bg-white/10 px-4 text-buih outline-none transition focus:border-laut-muda focus:ring-2 focus:ring-laut-muda/40"
          />
        </label>

        <fieldset className="space-y-2">
          <legend className="text-sm font-medium text-buih/90">Target fokus harian</legend>
          <div className="grid grid-cols-5 gap-2">
            {PILIHAN_TARGET.map((m) => (
              <button
                key={m}
                type="button"
                aria-pressed={target === m}
                onClick={() => setTarget(m)}
                className={`min-h-11 rounded-xl border text-sm font-semibold transition ${
                  target === m
                    ? "border-laut-muda bg-laut/20 text-buih"
                    : "border-white/10 bg-white/5 text-buih/70 hover:border-white/25"
                }`}
              >
                {m}
              </button>
            ))}
          </div>
          <p className="text-xs text-buih/60">dalam menit per hari</p>
        </fieldset>

        {status && (
          <p
            role="status"
            className={`flex items-center gap-2 rounded-xl px-3 py-2 text-sm ${
              status.ok ? "bg-emerald-300/15 text-emerald-200" : "bg-koral/15 text-koral"
            }`}
          >
            {status.ok && <Check size={16} aria-hidden />} {status.pesan}
          </p>
        )}

        <Button type="submit" disabled={!berubah || menyimpan} className="w-full">
          {menyimpan ? "Menyimpan..." : "Simpan perubahan"}
        </Button>
      </form>
    </Card>
  );
}
