import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import DekKapalView from "@/components/dek/DekKapalView";
import { arusKuat } from "@/lib/arus";
import { awalHariWIB, formatTanggalPanjang, formatWaktuRelatif, jamWIB, sapaan } from "@/lib/waktu";

export const metadata = { title: "Dek Kapal — SELAMI" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const sekarang = new Date();
  const awalHari = awalHariWIB(sekarang).toISOString();

  // Semua query berjalan bersamaan supaya halaman cepat dimuat
  const [profil, sesiHariIni, sesiTerakhir, checkinTerbaru, stresSesudahHariIni] = await Promise.all([
    supabase.from("profiles").select("display_name, daily_goal_minutes").eq("id", user.id).single(),
    supabase
      .from("dive_sessions")
      .select("focused_seconds, distraction_count")
      .eq("status", "done")
      .gte("started_at", awalHari),
    supabase
      .from("dive_sessions")
      .select("focused_seconds, distraction_count, ended_at")
      .eq("status", "done")
      .order("ended_at", { ascending: false })
      .limit(1)
      .maybeSingle(),
    supabase.from("checkins").select("stress").order("created_at", { ascending: false }).limit(5),
    supabase.from("checkins").select("stress").eq("kind", "post").gte("created_at", awalHari),
  ]);

  const daftarSesi = sesiHariIni.data ?? [];
  const totalDetik = daftarSesi.reduce((n, s) => n + s.focused_seconds, 0);
  const totalDistraksi = daftarSesi.reduce((n, s) => n + s.distraction_count, 0);

  const stresSesudah = (stresSesudahHariIni.data ?? []).map((c) => c.stress as number);
  const rataStres =
    stresSesudah.length > 0
      ? Math.round((stresSesudah.reduce((a, b) => a + b, 0) / stresSesudah.length) * 10) / 10
      : null;

  const terakhir = sesiTerakhir.data;

  return (
    <DekKapalView
      data={{
        sapaan: sapaan(jamWIB(sekarang)),
        nama: profil.data?.display_name ?? "Penyelam",
        tanggal: formatTanggalPanjang(sekarang),
        targetMenit: profil.data?.daily_goal_minutes ?? 120,
        menitHariIni: Math.floor(totalDetik / 60),
        sesiHariIni: daftarSesi.length,
        distraksiHariIni: totalDistraksi,
        rataStresSesudah: rataStres,
        peringatanArus: arusKuat((checkinTerbaru.data ?? []).map((c) => c.stress as number)),
        sesiTerakhir:
          terakhir && terakhir.ended_at
            ? {
                menit: terakhir.focused_seconds / 60,
                distraksi: terakhir.distraction_count,
                waktu: formatWaktuRelatif(terakhir.ended_at, sekarang),
              }
            : null,
      }}
    />
  );
}
