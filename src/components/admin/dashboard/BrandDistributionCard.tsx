"use client";

import { useMemo } from "react";

import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
} from "recharts";

type Car = {
  brand: string | null;
};

interface Props {
  cars: Car[];
}

const COLORS = [
  "#B80F2A",
  "#2563EB",
  "#10B981",
  "#F59E0B",
  "#8B5CF6",
  "#EC4899",
  "#06B6D4",
  "#84CC16",
];

export function BrandDistributionCard({
  cars,
}: Props) {
  const totalCars = cars.length;

  const brandData = useMemo(() => {
    return Object.values(
      cars.reduce<
        Record<
          string,
          {
            name: string;
            total: number;
          }
        >
      >((acc, car) => {
        const brand = car.brand || "Sem marca";

        if (!acc[brand]) {
          acc[brand] = {
            name: brand,
            total: 0,
          };
        }

        acc[brand].total++;

        return acc;
      }, {})
    )
      .sort((a, b) => b.total - a.total)
      .map((brand, index) => ({
        ...brand,
        value: Number(
          ((brand.total / totalCars) * 100).toFixed(1)
        ),
        color: COLORS[index % COLORS.length],
      }));
  }, [cars, totalCars]);

  return (
    <div
      className="group relative overflow-hidden rounded-[32px] border border-white/70 bg-white/90 shadow-[0_25px_70px_rgba(15,23,42,.08)] backdrop-blur-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_35px_80px_rgba(15,23,42,.12)]"
      style={{
        background: `
          radial-gradient(circle at top left, rgba(184,15,42,.08) 0%, transparent 45%),
          linear-gradient(135deg,#ffffff 0%,#fcfcfc 100%)
        `,
      }}
    >
      {/* Glow */}
      <div
        className="absolute -left-20 -top-20 h-60 w-60 rounded-full blur-[90px] opacity-60 transition-all duration-700 group-hover:scale-125"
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

      {/* Cabeçalho */}
      <div className="relative z-10 border-b border-zinc-100/80 p-8">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-400">
              ESTOQUE
            </p>

            <h2 className="mt-3 text-[34px] font-black tracking-tight text-zinc-900">
              Distribuição por marca
            </h2>

            <p className="mt-2 text-[15px] text-zinc-500">
              Total de <strong>{totalCars}</strong> veículos cadastrados
            </p>
          </div>

          <span className="rounded-full bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-500">
            Tempo real
          </span>
        </div>
      </div>

      <div className="relative z-10 p-8">
        {totalCars === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#B80F2A"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 3v18" />
                <path d="M3 12h18" />
              </svg>
            </div>

            <h3 className="mt-6 text-2xl font-black text-zinc-900">
              Nenhuma marca cadastrada
            </h3>

            <p className="mt-3 max-w-md text-center text-zinc-500">
              Cadastre veículos para visualizar a distribuição do estoque.
            </p>
          </div>
        ) : (
          <div className="grid items-center gap-10 lg:grid-cols-[320px_1fr]">
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={brandData}
                    dataKey="total"
                    innerRadius={82}
                    outerRadius={118}
                    paddingAngle={4}
                    strokeWidth={0}
                  >
                    {brandData.map((brand) => (
                      <Cell
                        key={brand.name}
                        fill={brand.color}
                      />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-4">
              {brandData.map((brand) => (
                <div
                  key={brand.name}
                  className="group/item flex items-center justify-between rounded-2xl border border-zinc-100 bg-white p-5 transition-all duration-300 hover:border-red-200 hover:bg-red-50/40 hover:shadow-md"
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="h-4 w-4 rounded-full ring-4 ring-white"
                      style={{
                        backgroundColor: brand.color,
                      }}
                    />

                    <div>
                      <p className="font-bold text-zinc-900">
                        {brand.name}
                      </p>

                      <p className="text-sm text-zinc-500">
                        {brand.value}% do estoque
                      </p>
                    </div>
                  </div>

                  <div className="text-right">
                    <p className="text-2xl font-black text-zinc-900">
                      {brand.total}
                    </p>

                    <p className="text-xs uppercase tracking-wider text-zinc-400">
                      veículo{brand.total > 1 ? "s" : ""}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/60 to-transparent" />
    </div>
  );
}