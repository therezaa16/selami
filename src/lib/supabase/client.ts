import { createBrowserClient } from "@supabase/ssr";

// Satu fungsi untuk membuat koneksi Supabase di sisi browser
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}