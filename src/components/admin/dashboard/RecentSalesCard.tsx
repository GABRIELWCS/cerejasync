"use client";

import Image from "next/image";

type Sale = {
  id: number;
  sold_at: string;
  sale_price: number | string;
  customer_name: string;
  cars?: {
    image?: string | null;
    brand?: string | null;
    model?: string | null;
    version?: string | null;
  } | null;
};

interface Props {
  sales: Sale[];
}

export function RecentSalesCard({
  sales,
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
              VENDAS
            </p>

            <h2 className="mt-3 text-[34px] font-black tracking-tight text-zinc-900">
              Últimas vendas
            </h2>
          </div>

          <span className="rounded-full bg-red-50 px-4 py-2 text-xs font-semibold text-[#B80F2A]">
            {sales.length} venda{sales.length !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      <div className="relative z-10 p-8">
        {sales.length === 0 ? (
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
                <path d="M3 3h18v13H3z" />
                <path d="M8 21h8" />
                <path d="M12 16v5" />
              </svg>
            </div>

            <h3 className="mt-6 text-2xl font-black text-zinc-900">
              Nenhuma venda registrada
            </h3>

            <p className="mt-3 max-w-sm text-center text-zinc-500">
              Assim que uma venda for concluída ela aparecerá aqui automaticamente.
            </p>
          </div>
        ) : (
          <div className="space-y-5">
            {sales.slice(0, 5).map((sale) => (
              <div
                key={sale.id}
                className="group/item flex items-center justify-between rounded-3xl border border-zinc-100 bg-white p-5 transition-all duration-300 hover:border-red-200 hover:bg-red-50/30 hover:shadow-lg"
              >
                <div className="flex items-center gap-5">
                  <div className="overflow-hidden rounded-3xl shadow-md">
                    {sale.cars?.image ? (
                      <Image
                        src={sale.cars.image}
                        alt={`${sale.cars.brand} ${sale.cars.model}`}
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
                      {sale.cars?.brand} {sale.cars?.model}
                    </h3>

                    {sale.cars?.version && (
                      <span className="mt-2 inline-flex rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
                        {sale.cars.version}
                      </span>
                    )}

                    <p className="mt-3 text-xs uppercase tracking-[0.25em] text-zinc-400">
                      Cliente
                    </p>

                    <p className="mt-1 font-semibold text-zinc-800">
                      {sale.customer_name}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <p className="text-2xl font-black text-[#B80F2A]">
                    {Number(sale.sale_price).toLocaleString("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    })}
                  </p>

                  <p className="mt-2 text-sm text-zinc-500">
                    {new Date(sale.sold_at).toLocaleDateString("pt-BR")}
                  </p>

                  <span className="mt-3 inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-700">
                    Concluída
                  </span>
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