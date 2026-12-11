import Link from "next/link";

type Varian = "utama" | "kedua" | "hantu";

const DASAR =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-6 font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-laut-muda focus-visible:ring-offset-2 focus-visible:ring-offset-palung disabled:cursor-not-allowed disabled:opacity-60";

const VARIAN: Record<Varian, string> = {
  utama: "bg-koral text-palung shadow-lg shadow-koral/25 hover:brightness-110",
  kedua: "border border-white/20 bg-white/10 text-buih backdrop-blur hover:bg-white/15",
  hantu: "text-buih/80 hover:bg-white/10 hover:text-buih",
};

export function kelasTombol(varian: Varian = "utama", tambahan = "") {
  return `${DASAR} ${VARIAN[varian]} ${tambahan}`;
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & { varian?: Varian };

export function Button({ varian = "utama", className = "", ...props }: ButtonProps) {
  return <button {...props} className={kelasTombol(varian, className)} />;
}

type ButtonLinkProps = React.ComponentProps<typeof Link> & { varian?: Varian };

export function ButtonLink({ varian = "utama", className = "", ...props }: ButtonLinkProps) {
  return <Link {...props} className={kelasTombol(varian, className)} />;
}
