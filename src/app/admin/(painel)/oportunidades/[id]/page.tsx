import Image from "next/image";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { getCurrentDealership } from "@/lib/currentDealership";
import { UpdateStatus } from "@/components/admin/UpdateStatus";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

function statusColor(status: string) {
  switch (status) {
    case "Novo":
      return "bg-blue-100 text-blue-700";

    case "Em análise":
      return "bg-yellow-100 text-yellow-700";

    case "Aprovado":
      return "bg-green-100 text-green-700";

    case "Recusado":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default async function OpportunityDetails({ params }: Props) {
  const supabase = await createClient();

  const { id } = await params;

  const dealership = await getCurrentDealership();

  if (!dealership) {
    notFound();
  }

  const { data: opportunity, error } = await supabase
    .from("financing_requests")
    .select(`
      *,
      cars (
        *
      )
    `)
    .eq("id", id)
    .eq("dealership_id", dealership.id)
    .single();

  if (error || !opportunity) {
    console.error(error);
    notFound();
  }

  const car = Array.isArray(opportunity.cars)
    ? opportunity.cars[0]
    : opportunity.cars;

  return (
    <div className="space-y-8">

      {/* Cabeçalho */}

      <div className="flex items-start justify-between">

        <div>
          <h1 className="text-3xl font-bold">
            {opportunity.name}
          </h1>

          <p className="mt-1 text-gray-500">
            {car?.brand} {car?.model} • {car?.version}
          </p>

          <p className="text-sm text-gray-400">
            Criada em{" "}
            {new Date(opportunity.created_at).toLocaleString("pt-BR")}
          </p>
        </div>

        <span
          className={`rounded-full px-4 py-2 text-sm font-semibold ${statusColor(
            opportunity.status
          )}`}
        >
          {opportunity.status}
        </span>

      </div>

      <div className="grid gap-6 lg:grid-cols-2">

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="mb-6 text-xl font-bold">
            Cliente
          </h2>

          <div className="space-y-5">

            <div>
              <p className="text-sm text-gray-500">Nome</p>
              <p className="text-lg font-semibold">{opportunity.name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Telefone</p>
              <p className="font-medium">{opportunity.phone}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">CPF</p>
              <p className="font-medium">{opportunity.cpf}</p>
            </div>

          </div>

        </div>

        <div className="rounded-2xl bg-white p-6 shadow">

          <h2 className="mb-6 text-xl font-bold">
            Veículo
          </h2>

          {car && (
            <>
              <Image
                src={car.image}
                alt={car.model}
                width={700}
                height={450}
                className="mb-6 rounded-xl"
              />

              <h3 className="text-2xl font-bold">
                {car.brand} {car.model}
              </h3>

              <p className="text-gray-500">
                {car.version}
              </p>

              <p className="mt-3 text-3xl font-bold text-red-600">
                {car.price.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </p>

              <div className="mt-5 flex flex-wrap gap-3">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
                  {car.year}
                </span>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
                  {car.transmission}
                </span>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-sm">
                  {car.fuel}
                </span>
              </div>
            </>
          )}

        </div>

      </div>

      <div>

        <h2 className="mb-4 text-xl font-bold">
          Simulação
        </h2>

        <div className="grid gap-6 md:grid-cols-3">

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">Entrada</p>

            <p className="mt-2 text-2xl font-bold">
              {(opportunity.down_payment ?? 0).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">Parcelas</p>

            <p className="mt-2 text-2xl font-bold">
              {opportunity.installments}x
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow">
            <p className="text-sm text-gray-500">Renda</p>

            <p className="mt-2 text-2xl font-bold">
              {(opportunity.income ?? 0).toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>
          </div>

        </div>

      </div>

      <div className="flex flex-wrap gap-4">

        <a
          href={`https://wa.me/55${opportunity.phone.replace(/\D/g, "")}?text=${encodeURIComponent(
`Olá ${opportunity.name}!

Recebemos sua solicitação de financiamento para o ${car?.brand} ${car?.model}.

Gostaríamos de dar continuidade ao seu atendimento e tirar qualquer dúvida.

Quando puder, nos responda por aqui.

Equipe ${dealership?.name ?? "DriveOne"}`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          WhatsApp
        </a>

        <UpdateStatus
          id={String(opportunity.id)}
          currentStatus={opportunity.status}
        />

      </div>

    </div>
  );
}