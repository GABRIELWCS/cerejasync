"use client";

import Image from "next/image";

type Car = {
  id: number;
  brand: string;
  model: string;
  version?: string | null;
  year: number;
  price: number | string;
  image?: string | null;
  sold: boolean;
};

interface Props {
  cars: Car[];
}

export function RecentCarsCard({
  cars,
}: Props) {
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
              Últimos veículos
            </h2>
          </div>

          <span className="rounded-full bg-red-50 px-4 py-2 text-xs font-semibold text-[var(--cereja)]">
            {cars.length} veículo{cars.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      <div className="relative z-10 p-8">
        {cars.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-red-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="38"
                height="38"
                viewBox="0 0 24 24"
                fill="none"
                stroke="var(--cereja)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 16H9m10-5h1a1 1 0 0 1 1 1v3a2 2 0 0 1-2 2h-1M3 11l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5M5 16a1 1 0 1 1-2 0 1 1 0 0 1 2 0Zm16 0a1 1 0 1 1-2 0 1 1 0 0 1 2 0ZM6 16h12" />
              </svg>
            </div>

            <h3 className="mt-6 text-2xl font-black text-zinc-900">
              Nenhum veículo cadastrado
            </h3>

            <p className="mt-3 max-w-sm text-center text-zinc-500">
              Os veículos cadastrados aparecerão aqui automaticamente.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {cars.slice(0, 5).map((car) => (
              <div
                key={car.id}
                className="group/item flex items-center justify-between rounded-3xl border border-zinc-100 bg-white p-5 transition-all duration-300 hover:border-red-200 hover:bg-red-50/30 hover:shadow-lg"
              >
                <div className="flex items-center gap-5">
                  <div className="overflow-hidden rounded-3xl shadow-md">
                    {car.image ? (
                      <Image
                        src={car.image}
                        alt={`${car.brand} ${car.model}`}
                        width={78}
                        height={78}
                        className="h-[78px] w-[78px] object-cover transition-transform duration-500 group-hover/item:scale-110"
                      />
                    ) : (
                      <div className="flex h-[78px] w-[78px] items-center justify-center bg-zinc-100 text-4xl">
                        🚗
                      </div>
                    )}
                  </div>

                  <div>
                    <h3 className="text-lg font-black text-zinc-900">
                      {car.brand} {car.model}
                    </h3>

                    {car.version && (
                      <span className="mt-2 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                        {car.version}
                      </span>
                    )}

                    <p className="mt-3 text-xs uppercase tracking-[0.25em] text-zinc-400">
                      Ano
                    </p>

                    <p className="mt-1 font-semibold text-zinc-800">
                      {car.year}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-black text-[var(--cereja)]">
                    {Number(car.price).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>

                  {car.sold ? (
                    <span className="mt-3 inline-flex rounded-full bg-red-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-red-700">
                      Vendido
                    </span>
                  ) : (
                    <span className="mt-3 inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-700">
                      Em estoque
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-white/60 to-transparent" />
    </div>
  );
}