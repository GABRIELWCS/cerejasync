"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  Tooltip,
} from "recharts";

interface Props {
  value: string;
  subtitle: string;
  data: {
    monthName: string;
    revenue: number;
  }[];
}

function CustomTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: {
    value: number | string;
  }[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;

  const value = Number(payload[0].value);

  return (
    <div className="rounded-3xl border border-white/70 bg-white/95 px-5 py-4 shadow-2xl backdrop-blur-xl">
      <p className="text-[10px] font-bold uppercase tracking-[0.35em] text-zinc-400">
        {label}
      </p>

      <div className="mt-3">
        <p className="text-sm text-zinc-500">
          Receita
        </p>

        <p className="mt-1 text-xl font-black text-zinc-900">
          {value.toLocaleString("pt-BR", {
            style: "currency",
            currency: "BRL",
          })}
        </p>
      </div>
    </div>
  );
}

export function MonthlyRevenueCard({
  value,
  subtitle,
  data,
}: Props) {
  return (
    <div
      className="group relative overflow-hidden rounded-[32px] border border-white/70 bg-white/90 shadow-[0_25px_70px_rgba(15,23,42,.08)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_80px_rgba(15,23,42,.12)]"
      style={{
        background: `
          radial-gradient(circle at top left, rgba(184,15,42,.10) 0%, transparent 45%),
          linear-gradient(135deg,#ffffff 0%,#fcfcfc 100%)
        `,
      }}
    >
      {/* Glow */}
      <div
        className="absolute -left-20 -top-20 h-56 w-56 rounded-full blur-[90px] opacity-60 transition-all duration-700 group-hover:scale-125"
        style={{
          background: "rgba(184,15,42,.18)",
        }}
      />

      {/* Barra lateral */}
      <div
        className="absolute left-0 top-0 h-full w-[5px]"
        style={{
          background:
            "linear-gradient(to bottom,var(--cereja),#D91C3C,#10B981)",
        }}
      />

      <div className="relative z-10 p-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-400">
          FATURAMENTO MÊS A MÊS
        </p>

        <h2 className="mt-4 text-[44px] font-black leading-none tracking-[-0.04em] text-zinc-900">
          {value}
        </h2>

        <p className="mt-3 text-[15px] text-zinc-500">
          {subtitle}
        </p>
      </div>

      <div className="h-[240px] px-5 pb-6">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={data}>
            <XAxis
              dataKey="monthName"
              axisLine={false}
              tickLine={false}
              tick={{
                fontSize: 11,
                fill: "#71717A",
                fontWeight: 600,
              }}
            />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{
                fill: "rgba(184,15,42,.05)",
              }}
            />

            <Bar
              dataKey="revenue"
              fill="#B80F2A"
              radius={[12, 12, 0, 0]}
              animationDuration={900}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/60 to-transparent" />
    </div>
  );
}