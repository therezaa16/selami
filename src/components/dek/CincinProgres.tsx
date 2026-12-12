// Cincin progres menit fokus hari ini terhadap target harian
export default function CincinProgres({ nilai, target }: { nilai: number; target: number }) {
  const R = 52;
  const KELILING = 2 * Math.PI * R;
  const progres = target > 0 ? Math.min(1, nilai / target) : 0;
  const persen = Math.round(progres * 100);

  return (
    <div
      className="relative h-36 w-36 shrink-0"
      role="img"
      aria-label={`${nilai} dari ${target} menit fokus hari ini (${persen}%)`}
    >
      <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
        <circle cx="60" cy="60" r={R} fill="none" stroke="rgb(255 255 255 / 0.12)" strokeWidth="10" />
        <circle
          cx="60"
          cy="60"
          r={R}
          fill="none"
          stroke={progres >= 1 ? "#6ee7b7" : "#7dd3fc"}
          strokeWidth="10"
          strokeLinecap="round"
          strokeDasharray={KELILING}
          strokeDashoffset={KELILING * (1 - progres)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <p className="text-3xl font-extrabold tabular-nums">{nilai}</p>
        <p className="text-xs text-buih/60">/ {target} menit</p>
      </div>
    </div>
  );
}
