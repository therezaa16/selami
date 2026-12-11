import BottomNav from "@/components/nav/BottomNav";

// Kerangka semua halaman aplikasi (setelah login): latar laut + navigasi bawah
export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-senja via-malam to-palung">
      <div className="mx-auto max-w-md px-5 pb-28 pt-8">{children}</div>
      <BottomNav />
    </div>
  );
}
