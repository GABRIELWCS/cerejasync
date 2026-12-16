import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { DeleteSaleButton } from "@/components/admin/DeleteSaleButton";
import { getCurrentDealership } from "@/lib/currentDealership";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function SaleDetailsPage({
  params,
}: Props) {
  const supabase = await createClient();

  const { id } = await params;

  const dealership = await getCurrentDealership();

  if (!dealership) {
    notFound();
  }

  const { data: sale, error } = await supabase
    .from("sales")
    .select(`
      *,
      cars (
        brand,
        model,
        version,
        year,
        image
      )
    `)
    .eq("id", id)
    .eq("dealership_id", dealership.id)
    .single();

  if (error || !sale) {
    console.error(error);
    notFound();
  }

  const car = Array.isArray(sale.cars) ? sale.cars[0] : sale.cars;

  return (
    <div className="space-y-8">

      {/* Cabeçalho */}

      <div className="rounded-2xl bg-white p-8 shadow">

        <div className="flex flex-col gap-8 lg:flex-row">

          <div className="lg:w-80">

            <Image
              src={car.image}
              alt={car.model}
              width={600}
              height={400}
              className="h-64 w-full rounded-xl object-cover"
            />

          </div>

          <div className="flex-1">

            <div className="flex items-start justify-between">

              <div>

                <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
                  Venda concluída
                </p>

                <h1 className="mt-2 text-4xl font-bold">
                  {sale.customer_name}
                </h1>

                <p className="mt-2 text-lg text-gray-600">
                  {car.brand} {car.model}
                </p>

                <p className="text-gray-500">
                  {car.version}
                </p>

                <p className="mt-2 text-sm text-gray-400">
                  {new Date(sale.sold_at).toLocaleString("pt-BR")}
                </p>

              </div>

              <div className="text-right">

                <span className="rounded-full bg-green-100 px-5 py-2 font-semibold text-green-700">
                  {sale.status}
                </span>

                <p className="mt-5 text-sm text-gray-500">
                  Valor da venda
                </p>

                <p className="text-5xl font-bold text-red-600">
                  {sale.sale_price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </p>

              </div>

            </div>

          </div>

        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">

          <div className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md">
            <p className="text-sm font-medium text-gray-500">
              Forma de pagamento
            </p>

            <p className="mt-3 text-2xl font-bold text-gray-900">
              {sale.payment_method}
            </p>
          </div>

          <div className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md">
            <p className="text-sm font-medium text-gray-500">
              Data da venda
            </p>

            <p className="mt-3 text-2xl font-bold text-gray-900">
              {new Date(sale.sold_at).toLocaleDateString("pt-BR")}
            </p>
          </div>

          <div className="rounded-2xl border bg-gray-50 p-6 transition hover:shadow-md">
            <p className="text-sm font-medium text-gray-500">
              Ano do veículo
            </p>

            <p className="mt-3 text-2xl font-bold text-gray-900">
              {car.year}
            </p>
          </div>

        </div>

      </div>

      <div className="grid gap-8 lg:grid-cols-2">

        <div className="rounded-2xl bg-white p-8 shadow">

          <h2 className="mb-6 text-xl font-bold">
            Cliente
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <p className="text-sm text-gray-500">Nome</p>
              <p className="text-lg font-semibold">{sale.customer_name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">CPF</p>
              <p className="font-medium">{sale.customer_document}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Telefone</p>
              <p className="font-medium">{sale.customer_phone}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium">{sale.customer_email}</p>
            </div>

          </div>

        </div>

        <div className="rounded-2xl bg-white p-8 shadow">

          <h2 className="mb-6 text-xl font-bold">
            Pagamento
          </h2>

          <div className="grid gap-6 md:grid-cols-2">

            <div>
              <p className="text-sm text-gray-500">Banco</p>
              <p className="font-medium">{sale.bank || "-"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Entrada</p>
              <p className="font-medium">
                {Number(sale.down_payment).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Parcelas</p>
              <p className="font-medium">{sale.installments || "-"}</p>
            </div>

            <div>
              <p className="text-sm text-gray-500">Valor da parcela</p>
              <p className="font-medium">
                {Number(sale.installment_value).toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </p>
            </div>

          </div>

        </div>

      </div>

      <div className="rounded-2xl bg-white p-8 shadow">
        <h2 className="mb-5 text-xl font-bold">
          Observações
        </h2>

        <p className="leading-8 text-gray-700">
          {sale.notes || "Nenhuma observação registrada."}
        </p>
      </div>

      <div className="flex items-center justify-between">

        <DeleteSaleButton
          saleId={sale.id}
          carId={sale.car_id}
        />

        <Link
          href="/admin/vendas"
          className="rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-black"
        >
          Voltar
        </Link>

      </div>

    </div>
  );
}