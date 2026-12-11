"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChartLine, House, User, Waves, Wind } from "lucide-react";

const MENU = [
  { href: "/dashboard", label: "Dek", ikon: House },
  { href: "/selam", label: "Selam", ikon: Waves },
  { href: "/napas", label: "Napas", ikon: Wind },
  { href: "/laporan", label: "Laporan", ikon: ChartLine },
  { href: "/profil", label: "Profil", ikon: User },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Navigasi utama"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-palung/80 pb-[env(safe-area-inset-bottom)] backdrop-blur-lg"
    >
      <ul className="mx-auto flex max-w-md justify-between px-2">
        {MENU.map(({ href, label, ikon: Ikon }) => {
          const aktif = pathname.startsWith(href);
          return (
            <li key={href} className="flex-1">
              <Link
                href={href}
                aria-current={aktif ? "page" : undefined}
                className={`flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium transition ${
                  aktif ? "text-laut-muda" : "text-buih/60 hover:text-buih"
                }`}
              >
                <Ikon size={22} strokeWidth={aktif ? 2.4 : 1.8} aria-hidden />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
