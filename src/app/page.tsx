
"use client";

import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase/client";

export default function Home() {
  const [status, setStatus] = useState("Mengecek koneksi...");

  useEffect(() => {
    const supabase = createClient();

    supabase
      .from("profiles")
      .select("id")
      .limit(1)
      .then(({ error, status }) =>
        setStatus(
          !error
            ? "Terhubung ke Supabase ✓"
            : error.code === "42501"
            ? "Terhubung ke Supabase ✓ (data terkunci untuk tamu)"
            : `Gagal (${status}): ${error.code ?? ""} ${error.message}`
        )
      );
  }, []);

  return (
    <main className="min-h-screen grid place-items-center bg-gradient-to-b from-laut via-senja to-palung p-6">
      <div className="text-center space-y-4">
        <h1 className="text-5xl font-extrabold tracking-tight">
          SELAMI
        </h1>
        <p className="text-buih/80">
          Selami fokusmu, jaga napasmu.
        </p>
        <p className="inline-block rounded-2xl bg-white/10 px-4 py-2 backdrop-blur">
          {status}
        </p>
      </div>
    </main>
  );
}
