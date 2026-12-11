import type { AuthError } from "@supabase/supabase-js";

const PESAN: Record<string, string> = {
  invalid_credentials: "Email atau kata sandi salah.",
  user_already_exists: "Email ini sudah terdaftar. Silakan masuk.",
  email_exists: "Email ini sudah terdaftar. Silakan masuk.",
  weak_password: "Kata sandi terlalu lemah. Gunakan minimal 8 karakter.",
  email_address_invalid: "Format email tidak valid.",
  validation_failed: "Periksa kembali email dan kata sandi.",
  email_not_confirmed: "Email belum dikonfirmasi.",
  over_request_rate_limit: "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.",
  over_email_send_rate_limit: "Terlalu banyak percobaan. Tunggu sebentar lalu coba lagi.",
};

export function pesanErrorAuth(error: AuthError): string {
  if (error.code && PESAN[error.code]) return PESAN[error.code];
  if (error.message.toLowerCase().includes("fetch")) {
    return "Tidak dapat terhubung. Periksa koneksi internet.";
  }
  // Saat pengembangan, tampilkan detail asli supaya mudah dilacak
  if (process.env.NODE_ENV !== "production") {
    return `Error (${error.status ?? "?"} / ${error.code ?? "tanpa kode"}): ${error.message}`;
  }
  return "Terjadi kesalahan. Coba lagi sebentar lagi.";
}
