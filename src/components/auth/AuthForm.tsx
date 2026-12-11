"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { pesanErrorAuth } from "@/lib/auth-errors";
import { Button } from "@/components/ui/Button";
import Bubbles from "@/components/laut/Bubbles";

type Props = { mode: "login" | "daftar"; next?: string };

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-buih/90">{label}</span>
      <input
        {...props}
        className="w-full min-h-11 rounded-2xl border border-white/15 bg-white/10 px-4 text-buih placeholder:text-buih/40 outline-none transition focus:border-laut-muda focus:ring-2 focus:ring-laut-muda/40"
      />
    </label>
  );
}

export default function AuthForm({ mode, next }: Props) {
  const router = useRouter();
  const isDaftar = mode === "daftar";

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Hanya izinkan tujuan di dalam aplikasi sendiri (mencegah open redirect)
  const tujuan = next && next.startsWith("/") && !next.startsWith("//") ? next : "/dashboard";

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    if (isDaftar && nama.trim().length < 2) return setError("Nama minimal 2 huruf.");
    if (!email.includes("@")) return setError("Format email tidak valid.");
    if (isDaftar && password.length < 8) return setError("Kata sandi minimal 8 karakter.");
    if (!isDaftar && password.length === 0) return setError("Kata sandi wajib diisi.");

    setLoading(true);
    const supabase = createClient();
    const { error } = isDaftar
      ? await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: { data: { display_name: nama.trim() } }, // dibaca oleh trigger profil
        })
      : await supabase.auth.signInWithPassword({ email: email.trim(), password });

    if (error) {
      setLoading(false);
      return setError(pesanErrorAuth(error));
    }

    router.push(tujuan);
    router.refresh();
  }

  return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-gradient-to-b from-senja via-malam to-palung px-5 py-10">
      <Bubbles />
      <form
        onSubmit={handleSubmit}
        noValidate
        className="relative w-full max-w-sm space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-md"
      >
        <div className="space-y-1 text-center">
          <Link href="/" className="text-sm font-bold tracking-[0.3em] text-laut-muda">
            SELAMI
          </Link>
          <h1 className="text-2xl font-bold">{isDaftar ? "Mulai menyelam" : "Selamat datang kembali"}</h1>
          <p className="text-sm text-buih/70">
            {isDaftar
              ? "Buat akun untuk mulai melatih fokus dan menjaga napasmu."
              : "Masuk untuk melanjutkan penyelamanmu."}
          </p>
        </div>

        {isDaftar && (
          <Field
            label="Nama panggilan"
            type="text"
            autoComplete="nickname"
            placeholder="Raka"
            value={nama}
            onChange={(e) => setNama(e.target.value)}
          />
        )}
        <Field
          label="Email"
          type="email"
          autoComplete="email"
          placeholder="kamu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <Field
          label="Kata sandi"
          type="password"
          autoComplete={isDaftar ? "new-password" : "current-password"}
          placeholder={isDaftar ? "Minimal 8 karakter" : "••••••••"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {error && (
          <p role="alert" className="rounded-xl bg-koral/15 px-3 py-2 text-sm text-koral">
            {error}
          </p>
        )}

        <Button type="submit" disabled={loading} className="w-full">
          {loading ? "Memproses..." : isDaftar ? "Daftar" : "Masuk"}
        </Button>

        <p className="text-center text-sm text-buih/70">
          {isDaftar ? "Sudah punya akun? " : "Belum punya akun? "}
          <Link href={isDaftar ? "/login" : "/daftar"} className="font-semibold text-laut-muda hover:underline">
            {isDaftar ? "Masuk" : "Daftar"}
          </Link>
        </p>
      </form>
    </main>
  );
}
