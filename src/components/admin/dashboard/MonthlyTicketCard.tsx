"use client";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip,
} from "recharts";

interface Props {
  value: string;
  subtitle: string;
  data: {
    monthName: string;
    ticket: number;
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
          Ticket médio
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

export function MonthlyTicketCard({
  value,
  subtitle,
  data,
}: Props) {
  return (
    <div
      className="group relative overflow-hidden rounded-[32px] border border-white/70 bg-white/90 shadow-[0_25px_70px_rgba(15,23,42,.08)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_80px_rgba(15,23,42,.12)]"
      style={{
        background: `
          radial-gradient(circle at top right, rgba(16,185,129,.10) 0%, transparent 45%),
          linear-gradient(135deg,#ffffff 0%,#fcfcfc 100%)
        `,
      }}
    >
      {/* Glow */}
      <div
        className="absolute -right-20 -top-20 h-56 w-56 rounded-full blur-[90px] opacity-60 transition-all duration-700 group-hover:scale-125"
        style={{
          background: "rgba(16,185,129,.18)",
        }}
      />

      {/* Barra lateral */}
      <div
        className="absolute left-0 top-0 h-full w-[5px]"
        style={{
          background:
            "linear-gradient(to bottom,#10B981,#34D399,#6EE7B7)",
        }}
      />

      <div className="relative z-10 p-7">
        <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-400">
          TICKET MÉDIO MÊS A MÊS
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
          <AreaChart data={data}>
            <defs>
              <linearGradient
                id="ticketGradient"
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="0%"
                  stopColor="#10B981"
                  stopOpacity={0.35}
                />
                <stop
                  offset="100%"
                  stopColor="#10B981"
                  stopOpacity={0}
                />
              </linearGradient>
            </defs>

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
                stroke: "#10B981",
                strokeDasharray: "4 4",
              }}
            />

            <Area
              type="natural"
              dataKey="ticket"
              stroke="#10B981"
              strokeWidth={4}
              fill="url(#ticketGradient)"
              animationDuration={900}
              dot={false}
              activeDot={{
                r: 7,
                fill: "#10B981",
                stroke: "#ffffff",
                strokeWidth: 3,
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/60 to-transparent" />
    </div>
  );
}