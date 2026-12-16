import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { createFinancingRequest } from "@/app/actions/financing";

type Props = {
  params: Promise<{
    slug: string;
    id: string;
  }>;
};

export default async function FinancingPage({ params }: Props) {
  const { slug, id } = await params;

  const {
    data: dealership,
    error: dealershipError,
  } = await supabase
    .from("dealerships")
    .select("*")
    .eq("slug", slug)
    .single();

  if (dealershipError || !dealership) {
    return <h1>Concessionária não encontrada.</h1>;
  }

  const {
    data: car,
    error: carError,
  } = await supabase
    .from("cars")
    .select("*")
    .eq("id", id)
    .eq("dealership_id", dealership.id)
    .single();

  if (carError || !car) {
    return <h1>Veículo não encontrado.</h1>;
  }

  return (
    <main className="min-h-screen bg-gray-100 py-14">
      <div className="mx-auto max-w-screen-xl px-6">
        <div className="grid gap-16 rounded-3xl bg-gray-50 p-10 shadow-xl lg:grid-cols-2">

          {/* ================= ESQUERDA ================= */}

          <div className="rounded-3xl border border-gray-200 bg-white p-6">
            <span className="inline-flex rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
              Veículo selecionado
            </span>

            <div className="mt-5 overflow-hidden rounded-2xl">
              <Image
                src={car.image}
                alt={`${car.brand} ${car.model}`}
                width={1200}
                height={800}
                className="h-80 w-full object-cover"
              />
            </div>

            <h1 className="mt-6 text-4xl font-bold text-gray-900">
              {car.brand} {car.model}
            </h1>

            <p className="mt-2 text-lg text-gray-500">
              {car.version}
            </p>

            <p className="mt-6 text-5xl font-extrabold text-red-600">
              {car.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>

            <div className="mt-8 grid grid-cols-2 gap-4">
              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">Ano</p>
                <p className="mt-1 text-lg font-bold">
                  {car.year}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Quilometragem
                </p>
                <p className="mt-1 text-lg font-bold">
                  {car.mileage.toLocaleString("pt-BR")} km
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Combustível
                </p>
                <p className="mt-1 text-lg font-bold">
                  {car.fuel}
                </p>
              </div>

              <div className="rounded-2xl bg-gray-50 p-4">
                <p className="text-sm text-gray-500">
                  Câmbio
                </p>
                <p className="mt-1 text-lg font-bold">
                  {car.transmission}
                </p>
              </div>
            </div>
          </div>

          {/* ================= DIREITA ================= */}

          <div>
            <h2 className="text-3xl font-bold">
              Simule seu financiamento
            </h2>

            <p className="mb-8 mt-2 text-gray-500">
              Preencha seus dados e nossa equipe entrará em contato com
              uma proposta personalizada.
            </p>

            <form
              action={async (formData) => {
                "use server";

                const result = await createFinancingRequest({
                  dealership_id: dealership.id,
                  car_id: car.id,
                  name: String(formData.get("name")),
                  phone: String(formData.get("phone")),
                  cpf: String(formData.get("cpf")),
                  down_payment:
                    Number(formData.get("down_payment")) || null,
                  installments: Number(formData.get("installments")),
                  income:
                    Number(formData.get("income")) || null,
                });

                if (!result.success) {
                  console.error(result.message);
                }
              }}
              className="space-y-4"
            >
              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Nome completo
                </label>

                <input
                  name="name"
                  type="text"
                  placeholder="Seu nome"
                  className="w-full rounded-xl border px-4 py-3 outline-none transition focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  WhatsApp
                </label>

                <input
                  name="phone"
                  type="tel"
                  placeholder="(12) 99999-9999"
                  maxLength={15}
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-red-500"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  CPF
                </label>

                <input
                  name="cpf"
                  type="text"
                  placeholder="000.000.000-00"
                  maxLength={14}
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-red-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Valor de entrada (opcional)
                </label>

                <input
                  name="down_payment"
                  type="number"
                  min={0}
                  placeholder="10000"
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-red-500"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Parcelas desejadas
                </label>

                <select
                  name="installments"
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-red-500"
                  required
                >
                  <option value="">Selecione</option>
                  <option value="12">12x</option>
                  <option value="24">24x</option>
                  <option value="36">36x</option>
                  <option value="48">48x</option>
                  <option value="60">60x</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold">
                  Renda mensal
                </label>

                <input
                  name="income"
                  type="number"
                  min={0}
                  placeholder="5000"
                  className="w-full rounded-xl border p-4 outline-none transition focus:border-red-500"
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-xl bg-red-600 py-4 text-lg font-bold text-white transition hover:bg-red-700"
              >
                Solicitar simulação
              </button>
            </form>
          </div>
        </div>
      </div>
    </main>
  );
}