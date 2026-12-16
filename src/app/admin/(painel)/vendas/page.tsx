import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentDealership } from "@/lib/currentDealership";

function paymentColor(method: string) {
  switch (method) {
    case "À vista":
      return "border-emerald-200 bg-emerald-50 text-emerald-700";

    case "Financiado":
      return "border-blue-200 bg-blue-50 text-blue-700";

    case "Consórcio":
      return "border-amber-200 bg-amber-50 text-amber-700";

    default:
      return "border-zinc-200 bg-zinc-50 text-zinc-700";
  }
}

export default async function VendasPage() {
  const supabase = await createClient();

  const dealership = await getCurrentDealership();

  if (!dealership) {
    redirect("/admin/login");
  }

  const { data: sales } = await supabase
    .from("sales")
    .select(`
      *,
      cars (
        id,
        brand,
        model,
        version,
        year,
        image
      )
    `)
    .eq("dealership_id", dealership.id)
    .order("sold_at", { ascending: false });

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Vendas
        </h1>

        <p className="text-gray-500">
          Histórico de vendas da concessionária.
        </p>
      </div>

      <div
        className="overflow-hidden rounded-3xl border border-red-100 bg-white shadow-[0_20px_60px_rgba(127,29,29,0.08)]"
        style={{
          background:
            "linear-gradient(180deg,#ffffff 0%,#fffdfd 100%)",
        }}
      >

        <table className="w-full">

          <thead>

            <tr
              className="border-b border-red-100"
              style={{
                background:
                  "linear-gradient(90deg,#fff7f8 0%,#ffffff 35%,#ffffff 65%,#fff7f8 100%)",
              }}
            >

              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Cliente
              </th>

              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Veículo
              </th>

              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Valor
              </th>

              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Forma
              </th>

              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Data
              </th>

              <th className="px-5 py-3.5 text-center text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Ações
              </th>

            </tr>

          </thead>

          <tbody className="divide-y divide-red-50">

            {sales?.map((sale) => {

              const car = Array.isArray(sale.cars)
                ? sale.cars[0]
                : sale.cars;

              return (

                <tr
                  key={sale.id}
                  className="group transition-all duration-300 hover:bg-red-50/40"
                >

                  <td className="px-5 py-4">

                    <div className="font-semibold text-red-950">
                      {sale.customer_name}
                    </div>

                    <div className="mt-1 text-sm text-gray-500">
                      {sale.customer_phone}
                    </div>

                  </td>

                  <td className="px-5 py-4">

                    {car && (

                      <div className="flex items-center gap-4">

                        <div className="h-16 w-24 overflow-hidden rounded-xl border border-red-100 bg-red-50/30 shadow-xs">

                          <Image
                            src={car.image}
                            alt={car.model}
                            width={120}
                            height={80}
                            className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                          />

                        </div>

                        <div>

                          <div className="font-semibold text-red-950">
                            {car.brand} {car.model}
                          </div>

                          <div className="text-sm text-gray-500">
                            {car.version}
                          </div>

                          <div className="text-sm text-gray-400">
                            {car.year}
                          </div>

                        </div>

                      </div>

                    )}

                  </td>

                  <td className="px-5 py-4">

                    <div className="text-sm font-bold text-red-950 tabular-nums">

                      {sale.sale_price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}

                    </div>

                    <p className="mt-0.5 text-[11px] text-red-400">
                      Valor da venda
                    </p>

                  </td>

                  <td className="px-5 py-4">

                    <span
                      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${paymentColor(
                        sale.payment_method
                      )}`}
                    >
                      {sale.payment_method}
                    </span>

                  </td>

                  <td className="px-5 py-4">

                    <div>
                      {new Date(sale.sold_at).toLocaleDateString("pt-BR")}
                    </div>

                    <div className="text-sm text-gray-500">

                      {new Date(sale.sold_at).toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}

                    </div>

                  </td>

                  <td className="px-5 py-4">

                    <div className="flex justify-center">

                      <Link
                        href={`/admin/vendas/${sale.id}`}
                        className="
                          inline-flex
                          cursor-pointer
                          items-center
                          justify-center
                          rounded-lg
                          border
                          border-red-200
                          bg-red-50
                          px-3
                          py-1.5
                          text-xs
                          font-medium
                          text-red-700
                          transition-colors
                          hover:border-red-300
                          hover:bg-red-100
                        "
                      >
                        Ver detalhes
                      </Link>

                    </div>

                  </td>

                </tr>

              );

            })}

            {(!sales || sales.length === 0) && (

              <tr>

                <td
                  colSpan={6}
                  className="px-6 py-14 text-center text-sm text-zinc-500"
                >
                  Nenhuma venda registrada.
                </td>

              </tr>

            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}