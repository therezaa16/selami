import type { NextConfig } from "next";

// Cache Components dimatikan supaya halaman yang membaca cookie login
// tidak wajib dibungkus <Suspense>. Aturan Tailwind untuk Turbopack tetap dipakai.
const nextConfig: NextConfig = {
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
