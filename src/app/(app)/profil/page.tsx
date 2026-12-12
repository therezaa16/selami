import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import LogoutButton from "@/components/auth/LogoutButton";
import ProfilForm from "@/components/profil/ProfilForm";
import HapusData from "@/components/profil/HapusData";

export const metadata = { title: "Profil — SELAMI" };

export default async function ProfilPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase
    .from("profiles")
    .select("display_name, daily_goal_minutes")
    .eq("id", user.id)
    .single();

  const nama = profile?.display_name ?? "Penyelam";

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">PROFIL</p>
        <h1 className="text-3xl font-bold">{nama}</h1>
        <p className="text-buih/70">{user.email}</p>
      </div>

      <ProfilForm userId={user.id} namaAwal={nama} targetAwal={profile?.daily_goal_minutes ?? 120} />

      <Card id="bantuan" className="scroll-mt-6 space-y-2">
        <p className="font-semibold">SELAMI bukan alat diagnosis</p>
        <p className="text-sm text-buih/70">
          SELAMI membantu membangun kebiasaan fokus dan mengenali stres. Jika kamu merasa tertekan
          berkepanjangan, sulit tidur, atau kehilangan minat pada hal-hal yang biasa kamu sukai,
          bicarakan dengan orang yang kamu percaya, konselor kampus atau sekolah, atau tenaga profesional.
        </p>
      </Card>

      <HapusData userId={user.id} />

      <LogoutButton />
    </div>
  );
}
