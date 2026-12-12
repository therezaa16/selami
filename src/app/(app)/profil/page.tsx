import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import LogoutButton from "@/components/auth/LogoutButton";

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

  return (
    <div className="space-y-6">
      <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">PROFIL</p>
      <h1 className="text-3xl font-bold">{profile?.display_name ?? "Penyelam"}</h1>

      <Card className="space-y-2">
        <p className="text-sm text-buih/60">Email</p>
        <p className="font-medium">{user.email}</p>
        <p className="pt-2 text-sm text-buih/60">Target fokus harian</p>
        <p className="font-medium">{profile?.daily_goal_minutes ?? 120} menit</p>
      </Card>

      <Card id="bantuan" className="scroll-mt-6 space-y-2">
        <p className="font-semibold">SELAMI bukan alat diagnosis</p>
        <p className="text-sm text-buih/70">
          SELAMI membantu membangun kebiasaan fokus dan mengenali stres. Jika kamu merasa
          tertekan berkepanjangan, bicarakan dengan orang yang kamu percaya atau tenaga profesional.
        </p>
      </Card>

      <LogoutButton />
    </div>
  );
}
