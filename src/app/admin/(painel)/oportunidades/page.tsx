import Image from "next/image";
import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentDealership } from "@/lib/currentDealership";

export default async function OportunidadesPage() {
  const supabase = await createClient();

  const dealership = await getCurrentDealership();

  if (!dealership) {
    redirect("/admin/login");
  }

  const { data: opportunities, error } = await supabase
    .from("financing_requests")
    .select(`
      id,
      created_at,
      name,
      phone,
      cpf,
      down_payment,
      installments,
      income,
      status,
      cars (
        id,
        brand,
        model,
        version,
        year,
        image,
        price
      )
    `)
    .eq("dealership_id", dealership.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
  }

  function statusColor(status: string) {
    switch (status) {
      case "Novo":
        return "border border-blue-200 bg-blue-50 text-blue-700";

      case "Em análise":
        return "border border-amber-200 bg-amber-50 text-amber-700";

      case "Aprovado":
        return "border border-emerald-200 bg-emerald-50 text-emerald-700";

      case "Recusado":
        return "border border-red-200 bg-red-50 text-red-700";

      default:
        return "border border-zinc-200 bg-zinc-100 text-zinc-700";
    }
  }

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-3xl font-bold">
          Oportunidades
        </h1>

        <p className="text-gray-500">
          Clientes que realizaram uma simulação de financiamento.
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
                Entrada
              </th>

              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Parcelas
              </th>

              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Status
              </th>

              <th className="px-5 py-3.5 text-left text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Data
              </th>

              <th className="px-5 py-3.5 text-right text-[11px] font-semibold uppercase tracking-wider text-red-900/70">
                Ações
              </th>

            </tr>

          </thead>

          <tbody className="divide-y divide-red-50">

            {opportunities?.map((opportunity) => {

              const car = Array.isArray(opportunity.cars)
                ? opportunity.cars[0]
                : opportunity.cars;

              return (

                <tr
                  key={opportunity.id}
                  className="group transition-all duration-300 hover:bg-red-50/40"
                >

                  <td className="px-5 py-4">

                    <div className="text-sm font-semibold text-red-950">
                      {opportunity.name}
                    </div>

                    <div className="text-xs text-zinc-500">
                      {opportunity.phone}
                    </div>

                    <div className="text-xs text-zinc-500">
                      {opportunity.cpf}
                    </div>

                  </td>

                  <td className="px-5 py-4">

                    {car ? (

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

                          <div className="text-sm font-semibold text-red-950">
                            {car.brand} {car.model}
                          </div>

                          <div className="text-xs text-zinc-500">
                            {car.version}
                          </div>

                          <div className="text-xs text-zinc-400">
                            {car.year}
                          </div>

                        </div>

                      </div>

                    ) : (
                      "Veículo não encontrado"
                    )}

                  </td>

                  <td className="px-5 py-4">
                    <p className="text-sm font-bold text-red-950">
                      {(opportunity.down_payment ?? 0).toLocaleString(
                        "pt-BR",
                        {
                          style: "currency",
                          currency: "BRL",
                        }
                      )}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <span className="inline-flex items-center rounded-md border border-red-100 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-900">
                      {opportunity.installments}x
                    </span>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${statusColor(
                        opportunity.status
                      )}`}
                    >
                      {opportunity.status}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-sm">
                    {new Date(
                      opportunity.created_at
                    ).toLocaleDateString("pt-BR")}

                    <br />

                    <span className="text-zinc-500">
                      {new Date(
                        opportunity.created_at
                      ).toLocaleTimeString("pt-BR", {
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </td>

                  <td className="px-5 py-4 text-right">
                    <Link
                      href={`/admin/oportunidades/${opportunity.id}`}
                      className="inline-flex cursor-pointer items-center rounded-lg border border-red-200 bg-red-50 px-3 py-1.5 text-xs font-medium text-red-700 transition-colors hover:border-red-300 hover:bg-red-100"
                    >
                      Ver detalhes
                    </Link>
                  </td>

                </tr>

              );
            })}

            {(!opportunities || opportunities.length === 0) && (
              <tr>
                <td
                  colSpan={7}
                  className="px-6 py-14 text-center text-sm text-zinc-500"
                >
                  Nenhuma oportunidade encontrada.
                </td>
              </tr>
            )}

          </tbody>

        </table>

      </div>

    </div>
  );
}