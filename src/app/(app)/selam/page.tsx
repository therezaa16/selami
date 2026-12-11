import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import SelamSession from "@/components/selam/SelamSession";

export const metadata = { title: "Sesi Selam — SELAMI" };

export default async function SelamPage({
  searchParams,
}: {
  searchParams: Promise<{ cepat?: string }>;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/selam");

  const { cepat } = await searchParams;
  return <SelamSession userId={user.id} cepat={cepat === "1"} />;
}
