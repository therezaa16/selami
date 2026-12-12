"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { DataHarian } from "@/lib/laporan";

const WARNA = {
  fokus: "#7dd3fc",
  sebelum: "#fb7185",
  sesudah: "#6ee7b7",
  distraksi: "#fbbf24",
  grid: "rgb(255 255 255 / 0.08)",
  teks: "rgb(224 242 254 / 0.6)",
};

const gayaTooltip = {
  contentStyle: {
    background: "#0c2d48",
    border: "1px solid rgb(255 255 255 / 0.15)",
    borderRadius: 12,
    color: "#e0f2fe",
    fontSize: 13,
  },
  labelStyle: { color: "#e0f2fe", fontWeight: 600 },
  cursor: { fill: "rgb(255 255 255 / 0.06)" },
};

const sumbuX = {
  dataKey: "label",
  tick: { fill: WARNA.teks, fontSize: 12 },
  axisLine: false,
  tickLine: false,
} as const;

function Kerangka({ judul, keterangan, children }: { judul: string; keterangan: string; children: React.ReactNode }) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md">
      <h2 className="font-semibold">{judul}</h2>
      <p className="mb-4 text-sm text-buih/60">{keterangan}</p>
      <div className="h-52">{children}</div>
    </section>
  );
}

export function GrafikFokus({ data, target }: { data: DataHarian[]; target: number }) {
  return (
    <Kerangka judul="Menit fokus per hari" keterangan={`Garis putus-putus: target ${target} menit`}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={WARNA.grid} />
          <XAxis {...sumbuX} />
          <YAxis tick={{ fill: WARNA.teks, fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip {...gayaTooltip} formatter={(v) => [`${v} menit`, "Fokus"]} />
          <ReferenceLine y={target} stroke="rgb(224 242 254 / 0.45)" strokeDasharray="4 4" />
          <Bar dataKey="menit" fill={WARNA.fokus} radius={[6, 6, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </Kerangka>
  );
}

export function GrafikStres({ data }: { data: DataHarian[] }) {
  return (
    <Kerangka judul="Stres sebelum vs sesudah menyelam" keterangan="Skala 1 (tenang) sampai 5 (sangat tertekan)">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={WARNA.grid} />
          <XAxis {...sumbuX} />
          <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} tick={{ fill: WARNA.teks, fontSize: 12 }} axisLine={false} tickLine={false} />
          <Tooltip {...gayaTooltip} cursor={{ stroke: "rgb(255 255 255 / 0.2)" }} />
          <Legend wrapperStyle={{ fontSize: 12, color: WARNA.teks }} iconType="circle" />
          <Line
            type="monotone"
            dataKey="stresSebelum"
            name="Sebelum"
            stroke={WARNA.sebelum}
            strokeWidth={2.5}
            dot={{ r: 3.5, fill: WARNA.sebelum }}
            connectNulls
          />
          <Line
            type="monotone"
            dataKey="stresSesudah"
            name="Sesudah"
            stroke={WARNA.sesudah}
            strokeWidth={2.5}
            dot={{ r: 3.5, fill: WARNA.sesudah }}
            connectNulls
          />
        </LineChart>
      </ResponsiveContainer>
    </Kerangka>
  );
}

export function GrafikDistraksi({ data }: { data: DataHarian[] }) {
  return (
    <Kerangka judul="Distraksi per hari" keterangan="Berapa kali tab ditinggalkan saat menyelam">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 4, left: -20, bottom: 0 }}>
          <CartesianGrid vertical={false} stroke={WARNA.grid} />
          <XAxis {...sumbuX} />
          <YAxis tick={{ fill: WARNA.teks, fontSize: 12 }} axisLine={false} tickLine={false} allowDecimals={false} />
          <Tooltip {...gayaTooltip} formatter={(v) => [`${v} kali`, "Distraksi"]} />
          <Bar dataKey="distraksi" fill={WARNA.distraksi} radius={[6, 6, 0, 0]} maxBarSize={28} />
        </BarChart>
      </ResponsiveContainer>
    </Kerangka>
  );
}
