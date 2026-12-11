import { redirect } from "next/navigation";
import { Waves } from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { Card } from "@/components/ui/Card";
import { ButtonLink } from "@/components/ui/Button";

export const metadata = { title: "Dek Kapal — SELAMI" };

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile, error } = await supabase
    .from("profiles")
    .select("display_name, daily_goal_minutes")
    .eq("id", user.id)
    .single();

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <p className="text-sm font-bold tracking-[0.3em] text-laut-muda">DEK KAPAL</p>
        <h1 className="text-3xl font-bold">Halo, {profile?.display_name ?? "Penyelam"}</h1>
        <p className="text-buih/70">Siap menyelam hari ini?</p>
      </div>

      <Card>
        {error ? (
          <p className="text-koral">Profil gagal dimuat: {error.message}</p>
        ) : (
          <p className="text-buih/80">
            Target fokus harianmu: <b className="text-buih">{profile?.daily_goal_minutes} menit</b>
          </p>
        )}
      </Card>

      <ButtonLink href="/selam" className="w-full">
        <Waves size={20} aria-hidden /> Mulai Selam
      </ButtonLink>
    </div>
  );
}
