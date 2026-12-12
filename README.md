# SELAMI — Selami fokusmu, jaga napasmu

**SELAMI** adalah web app pendamping fokus dan kesehatan mental untuk pelajar dan mahasiswa. Setiap sesi fokus diwujudkan sebagai penyelaman ke laut dalam: semakin lama kamu fokus, semakin dalam kamu menyelam. Sebelum dan sesudah menyelam, pengguna mengisi **Cek Oksigen** (mood, stres, energi), sehingga dampak setiap sesi terhadap stres bisa terlihat.

> Karya untuk **Web Application Competition — TECHCOMFEST 2027**
> Sub-tema 3: **Smart Lifestyle & Digital Wellbeing** · mendukung **SDG 3: Good Health and Well-being**

🔗 **Demo:** https://selami-one.vercel.app
🎬 **Video demo:** _(tautan Google Drive)_

| Akun demo | |
| --- | --- |
| Email | _(isi email akun demo)_ |
| Kata sandi | _(isi kata sandi akun demo)_ |

---

## Masalah

- **1 dari 3 remaja Indonesia** (10–17 tahun) mengalami masalah kesehatan mental dalam 12 bulan terakhir.
- Hanya **2,6%** dari mereka yang memakai layanan kesehatan mental atau konseling.
- Di saat yang sama, notifikasi dan perpindahan aplikasi terus memecah fokus belajar.

Sumber: [Survei I-NAMHS 2022, UGM](https://ugm.ac.id/id/berita/23086-hasil-survei-i-namhs-satu-dari-tiga-remaja-indonesia-memiliki-masalah-kesehatan-mental/)

## Solusi dan fitur

| Fitur | Penjelasan |
| --- | --- |
| **Sesi Selam** | Fokus 15/25/50 menit. Latar berubah melewati 4 zona kedalaman (Cahaya → Senja → Tengah Malam → Palung). Meninggalkan tab membuat penyelam "naik ke permukaan" dan distraksi tercatat. |
| **Cek Oksigen** | Check-in 10 detik untuk mood, stres, dan energi (skala 1–5) sebelum dan sesudah sesi. |
| **Dek Kapal** | Progres fokus hari ini terhadap target, jumlah sesi, distraksi, dan rata-rata stres setelah sesi. |
| **Napas Dalam** | Latihan napas kotak 4-4-4-4 dengan gelembung pemandu. |
| **Laporan Arus** | Ringkasan dan grafik 7 hari: menit fokus, stres sebelum vs sesudah, distraksi. |
| **Peringatan Arus Kuat** | Muncul jika 3 dari 5 check-in terakhir bernilai stres ≥ 4, mengarahkan ke Napas Dalam dan informasi bantuan. |

SELAMI **bukan alat diagnosis**. Aplikasi ini membantu membangun kebiasaan fokus dan mengenali stres lebih awal.

## Teknologi

| Lapisan | Teknologi |
| --- | --- |
| Frontend | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4 |
| Animasi dan grafik | Framer Motion, SVG, Recharts |
| Auth dan database | Supabase (Auth email/password, PostgreSQL, Row Level Security) |
| Hosting | Vercel |

## Cara kerja teknis

- **Timer akurat:** waktu fokus dihitung dari selisih jam (`sekarang − mulai − waktu tab ditinggalkan − waktu jeda`), bukan dari hitungan interval, sehingga tetap akurat walaupun browser menidurkan tab.
- **Deteksi distraksi:** event `visibilitychange` mencatat setiap kali tab disembunyikan selama sesi.
- **Zona waktu:** "hari ini" dihitung dalam WIB, karena server berjalan di UTC.
- **Perbandingan stres yang adil:** hanya sesi yang memiliki cek sebelum *dan* sesudah yang dihitung.

## Keamanan dan privasi data

- **Row Level Security** aktif di semua tabel: setiap pengguna hanya bisa membaca dan menulis datanya sendiri.
- Hak akses tabel hanya diberikan ke peran `authenticated`. Pengunjung yang belum login tidak bisa mengakses data.
- `proxy.ts` memverifikasi sesi di server (`getUser()`) sebelum halaman aplikasi dibuka.
- Tidak ada kunci rahasia (`service_role`) di kode maupun repo. Kunci publik disimpan di environment variable.
- Pengguna bisa menghapus seluruh riwayat penyelaman dan check-in dari halaman Profil.

## Menjalankan secara lokal

```bash
git clone https://github.com/therezaa16/selami.git
cd selami
npm install
```

1. Buat proyek di [supabase.com](https://supabase.com), lalu jalankan `supabase/schema.sql` di SQL Editor.
2. Di **Authentication → Sign In / Providers**: aktifkan Email, matikan *Confirm email*.
3. Buat file `.env.local`:

   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sb_publishable_xxxx
   ```

4. Jalankan `npm run dev` lalu buka http://localhost:3000.

Tambahkan `?cepat=1` di halaman Sesi Selam (`/selam?cepat=1`) untuk mode uji (1 detik = 1 menit).
Untuk mengisi data contoh 7 hari, gunakan `supabase/seed-demo.sql`.

## Struktur folder

```text
src/
  app/
    page.tsx                landing page
    (auth)/login, daftar    halaman masuk dan daftar
    (app)/                  halaman setelah login (dashboard, selam, napas, laporan, profil)
  components/               komponen UI per fitur
  lib/
    zones.ts                aturan zona kedalaman
    arus.ts                 aturan peringatan Arus Kuat
    laporan.ts              pengolahan data Laporan Arus
    waktu.ts                utilitas waktu WIB
    supabase/               koneksi Supabase (browser dan server)
  proxy.ts                  pengaman halaman (cek login)
supabase/
  schema.sql                skema database, RLS, trigger
  seed-demo.sql             data contoh untuk akun demo
```

## Penggunaan AI

Dalam pengembangan, kami menggunakan asisten AI (Claude) untuk membantu menyusun konsep, membuat draf kode, dan mencari penyebab error. Seluruh kode telah kami baca, uji, dan pahami, dan kami bertanggung jawab penuh atas keamanan data pengguna serta mampu menjelaskan setiap bagian aplikasi.

## Kredit aset

- Ikon: [Lucide](https://lucide.dev) (lisensi ISC)
- Font: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) (SIL Open Font License)
- Ilustrasi ikan, gelembung, penyelam, dan ikon aplikasi: SVG buatan sendiri
