// Pratinjau layar Sesi Selam di landing page (hanya tampil di layar lebar)
export default function HeroPreview() {
  const R = 54;
  const KELILING = 2 * Math.PI * R;
  return (
    <div aria-hidden className="relative hidden lg:block">
      <div className="absolute -inset-10 rounded-full bg-laut-muda/20 blur-3xl" />
      <div className="relative w-72 rotate-3 rounded-[2.5rem] border border-white/20 bg-gradient-to-b from-senja via-malam to-palung p-6 shadow-2xl shadow-black/40">
        <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-white/20" />
        <p className="text-[10px] font-bold tracking-[0.3em] text-laut-muda">ZONA TENGAH MALAM</p>
        <p className="mt-1 text-3xl font-extrabold">
          2.400 <span className="text-base font-semibold text-buih/70">m</span>
        </p>
        <p className="text-xs text-buih/60">Hanya cahaya dari dalam dirimu.</p>

        <div className="relative mx-auto my-6 h-40 w-40">
          <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
            <circle cx="70" cy="70" r={R} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="8" />
            <circle
              cx="70"
              cy="70"
              r={R}
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="8"
              strokeLinecap="round"
              strokeDasharray={KELILING}
              strokeDashoffset={KELILING * 0.32}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-3xl font-extrabold tabular-nums">08:12</p>
            <p className="text-xs text-buih/60">tersisa</p>
          </div>
        </div>

        {[
          { x: "12%", y: "30%" },
          { x: "85%", y: "45%" },
          { x: "20%", y: "78%" },
          { x: "78%", y: "82%" },
        ].map((c, i) => (
          <span
            key={i}
            className="kedip absolute h-1.5 w-1.5 rounded-full bg-cyan-200 shadow-[0_0_10px_3px_rgb(103_232_249/0.6)]"
            style={{ left: c.x, top: c.y, animationDelay: `${i * 0.8}s` }}
          />
        ))}

        <div className="grid grid-cols-2 gap-2">
          <div className="rounded-xl border border-white/15 bg-white/10 py-2 text-center text-xs font-semibold">Jeda</div>
          <div className="rounded-xl border border-white/15 bg-white/10 py-2 text-center text-xs font-semibold">Selesai</div>
        </div>
      </div>
    </div>
  );
}
