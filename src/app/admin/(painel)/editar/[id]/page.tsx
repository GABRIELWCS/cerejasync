import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { VehicleForm } from "@/components/admin/VehicleForm";
import { getCurrentDealership } from "@/lib/currentDealership";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function EditarVeiculoPage({
  params,
}: PageProps) {
  const supabase = await createClient();

  const { id } = await params;

  const dealership = await getCurrentDealership();

  if (!dealership) {
    notFound();
  }

  // Busca veículo
  const { data: car, error } = await supabase
    .from("cars")
    .select(`
      *,
      sales (*)
    `)
    .eq("id", id)
    .eq("dealership_id", dealership.id)
    .single();

  if (error || !car) {
    console.error(error);
    notFound();
  }

  // Busca galeria
  const { data: gallery } = await supabase
    .from("car_images")
    .select("*")
    .eq("car_id", Number(id))
    .order("position");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">
          Editar veículo
        </h1>

        <p className="text-gray-500">
          Atualize as informações do veículo.
        </p>
      </div>

      <VehicleForm
        initialData={car}
        initialSale={car.sales?.[0]}
        initialGallery={gallery ?? []}
      />
    </div>
  );
}