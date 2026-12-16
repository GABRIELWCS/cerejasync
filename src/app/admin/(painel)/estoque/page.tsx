import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { EstoqueContent } from "@/components/admin/EstoqueContent";
import { getCurrentDealership } from "@/lib/currentDealership";

export default async function EstoquePage() {
  const supabase = await createClient();

  const dealership = await getCurrentDealership();

  if (!dealership) {
    redirect("/admin/login");
  }

  const { data: cars, error } = await supabase
    .from("cars")
    .select(`
      id,
      brand,
      model,
      version,
      year,
      price,
      image,
      featured,
      sold,
      sales (
        id,
        sold_at,
        sale_price,
        customer_name
      )
    `)
    .eq("dealership_id", dealership.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-red-950">
            Estoque
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Gerencie todos os veículos cadastrados.
          </p>
        </div>

        <Link
          href="/admin/novo-veiculo"
          className="
            inline-flex
            items-center
            gap-2
            rounded-xl
            border
            border-red-700
            bg-gradient-to-r
            from-red-700
            via-red-600
            to-red-700
            px-5
            py-3
            text-sm
            font-semibold
            text-white
            shadow-lg
            shadow-red-900/20
            transition-all
            duration-300
            hover:-translate-y-0.5
            hover:shadow-xl
            hover:shadow-red-900/30
            active:scale-95
            cursor-pointer
          "
        >
          <span className="text-lg leading-none">＋</span>
          Novo veículo
        </Link>
      </div>

      <EstoqueContent cars={cars ?? []} />
    </div>
  );
}