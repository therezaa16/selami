// Tampilan sementara saat halaman aplikasi dimuat
export default function Memuat() {
  return (
    <div className="animate-pulse space-y-6" aria-busy="true" aria-label="Memuat">
      <div className="space-y-2">
        <div className="h-3 w-24 rounded-full bg-white/15" />
        <div className="h-8 w-56 rounded-full bg-white/15" />
        <div className="h-4 w-40 rounded-full bg-white/10" />
      </div>
      <div className="h-40 rounded-2xl bg-white/10" />
      <div className="h-11 rounded-2xl bg-white/10" />
      <div className="h-28 rounded-2xl bg-white/10" />
    </div>
  );
}
