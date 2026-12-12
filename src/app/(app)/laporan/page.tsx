import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import LaporanView from "@/components/laporan/LaporanView";
import { arusKuat } from "@/lib/arus";
import { awalRentangWIB, olahLaporan, type CheckinMentah, type SesiMentah } from "@/lib/laporan";

export const metadata = { title: "Laporan Arus — SELAMI" };

export default async function LaporanPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/laporan");

  const sekarang = new Date();
  const awal = awalRentangWIB(sekarang).toISOString();

  const [profil, sesi, checkin, checkinTerbaru] = await Promise.all([
    supabase.from("profiles").select("daily_goal_minutes").eq("id", user.id).single(),
    supabase
      .from("dive_sessions")
      .select("id, started_at, focused_seconds, distraction_count")
      .eq("status", "done")
      .gte("started_at", awal)
      .order("started_at"),
    supabase.from("checkins").select("session_id, kind, stress").gte("created_at", awal),
    supabase.from("checkins").select("stress").order("created_at", { ascending: false }).limit(5),
  ]);

  const data = olahLaporan(
    (sesi.data ?? []) as SesiMentah[],
    (checkin.data ?? []) as CheckinMentah[],
    sekarang
  );

  return (
    <LaporanView
      data={data}
      target={profil.data?.daily_goal_minutes ?? 120}
      peringatanArus={arusKuat((checkinTerbaru.data ?? []).map((c) => c.stress as number))}
    />
  );
}
