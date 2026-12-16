import Image from "next/image";
import Link from "next/link";
import { DeleteCarButton } from "./DeleteCarButton";

type Sale = {
  id: string;
  sold_at: string;
  sale_price: number;
  customer_name: string;
};

type Car = {
  id: number;
  brand: string;
  model: string;
  version: string;
  year: number;
  price: number;
  image: string;
  featured: boolean;
  sold: boolean;
  sales?: Sale[];
};

interface CarsTableProps {
  cars: Car[];
}

export function CarsTable({ cars }: CarsTableProps) {
  return (
    <div
        className="overflow-hidden rounded-3xl border border-red-100 bg-white shadow-[0_20px_60px_rgba(127,29,29,0.08)]"
        style={{
          background:
            "linear-gradient(180deg,#ffffff 0%,#fffdfd 100%)",
        }}
      >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-left">
          <thead>
              <tr
                className="border-b border-red-100"
                style={{
                  background:
                    "linear-gradient(90deg,#fff7f8 0%,#ffffff 35%,#ffffff 65%,#fff7f8 100%)",
                }}
              >
              <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Foto
              </th>
              <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Veículo
              </th>
              <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Ano
              </th>
              <th className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Preço
              </th>
              <th className="px-5 py-3.5 text-center text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Destaque
              </th>
              <th className="px-5 py-3.5 text-center text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Status
              </th>
              <th className="px-5 py-3.5 text-right text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Ações
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-red-50">
            {cars.map((car) => (
              <tr
                key={car.id}
                className="group transition-all duration-300 hover:bg-red-50/40"
              >
                <td className="px-5 py-4 align-middle">
                  <div className="h-16 w-24 overflow-hidden rounded-xl border border-red-100 bg-red-50/30 shadow-xs">
                    <Image
                      src={car.image || "/images/no-image.png"}
                      alt={`${car.brand} ${car.model}`}
                      width={120}
                      height={80}
                      className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                    />
                  </div>
                </td>

                <td className="px-5 py-4 align-middle">
                  <div className="max-w-[260px]">
                    <h3 className="truncate text-sm font-semibold text-red-950">
                      {car.brand} {car.model}
                    </h3>
                    <p className="mt-0.5 truncate text-xs text-zinc-500">
                      {car.version}
                    </p>
                  </div>
                </td>

                <td className="px-5 py-4 align-middle">
                  <span className="inline-flex items-center rounded-md border border-red-100 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-900 tabular-nums">
                    {car.year}
                  </span>
                </td>

                <td className="px-5 py-4 align-middle">
                  <div>
                    <p className="text-sm font-bold text-red-950 tabular-nums">
                      {car.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </p>
                    <p className="mt-0.5 text-[11px] text-red-400">
                      Preço anunciado
                    </p>
                  </div>
                </td>

                <td className="px-5 py-4 text-center align-middle">
                  {car.featured ? (
                    <span className="inline-flex items-center rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                      Destaque
                    </span>
                  ) : (
                    <span className="text-xs font-medium text-zinc-300">—</span>
                  )}
                </td>

                <td className="px-5 py-4 text-center align-middle">
                  {car.sold ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-2.5 py-0.5 text-[11px] font-semibold text-red-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
                      Vendido
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                      Disponível
                    </span>
                  )}
                </td>

                <td className="px-5 py-4 align-middle">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/editar/${car.id}`}
                      className="inline-flex items-center rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 shadow-2xs transition-colors hover:border-red-300 hover:bg-red-100 hover:text-zinc-900"
                    >
                      Editar
                    </Link>

                    {car.sold && car.sales?.[0] && (
                      <Link
                        href={`/admin/vendas/${car.sales[0].id}`}
                        className="inline-flex items-center rounded-lg border border-emerald-200 bg-emerald-50/80 px-3 py-1.5 text-xs font-medium text-emerald-700 transition-colors hover:bg-emerald-100"
                      >
                        Venda
                      </Link>
                    )}

                    <DeleteCarButton id={car.id} />
                  </div>
                </td>
              </tr>
            ))}

            {cars.length === 0 && (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-14 text-center text-sm text-zinc-500"
                >
                  Nenhum veículo cadastrado.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}