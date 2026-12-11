// Kartu kaca semi transparan: dasar semua kotak di SELAMI
export function Card({ className = "", ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={`rounded-2xl border border-white/10 bg-white/5 p-5 shadow-xl shadow-black/10 backdrop-blur-md ${className}`}
    />
  );
}
