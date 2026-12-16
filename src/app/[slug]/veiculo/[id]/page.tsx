import { supabase } from "@/lib/supabase";
import { VehicleGallery } from "@/components/vehicle/VehicleGallery";
import {
  Calendar,
  Fuel,
  Gauge,
  Settings2,
  MessageCircle,
  BadgeDollarSign,
} from "lucide-react";

type Props = {
  params: Promise<{
    slug: string;
    id: string;
  }>;
};

type CarImage = {
  id: number;
  image: string;
  position: number;
};

export default async function VehiclePage({ params }: Props) {
  const { slug, id } = await params;

  const { data: dealership } = await supabase
    .from("dealerships")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!dealership) {
    return <h1>Concessionária não encontrada</h1>;
  }

  const { data: car, error } = await supabase
    .from("cars")
    .select(`
      *,
      car_images (
        id,
        image,
        position
      )
    `)
    .eq("id", id)
    .eq("dealership_id", dealership.id)
    .single();

  console.log("ERRO:", error);
  console.log("CAR:", car);
  console.log("CAR:", JSON.stringify(car, null, 2));

  if (!car) {
    return <h1>Veículo não encontrado</h1>;
  }

  const gallery = [
    car.image,
    ...((car.car_images ?? []) as CarImage[])
      .sort((a, b) => a.position - b.position)
      .map((img) => img.image),
  ].filter(Boolean) as string[];

  const whatsapp = `55${dealership.phone.replace(/\D/g, "")}`;

  const whatsappMessage = encodeURIComponent(`Olá! Tenho interesse no veículo:

🚗 ${car.brand} ${car.model}
📋 ${car.version}
📅 Ano: ${car.year}
💰 ${car.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })}

Gostaria de mais informações sobre este veículo.`);

  return (
    <main className="min-h-screen bg-gray-100 py-14">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          {/* FOTO */}
          <div className="lg:sticky lg:top-8">
            <VehicleGallery
              images={gallery}
              alt={`${car.brand} ${car.model}`}
            />
          </div>

          {/* INFORMAÇÕES */}
          <div>
            <span className="inline-flex rounded-full bg-red-600 px-4 py-1 text-sm font-bold uppercase tracking-wide text-white">
              Destaque
            </span>

            <h1 className="mt-5 text-5xl font-extrabold text-gray-900">
              {car.brand} {car.model}
            </h1>

            <p className="mt-3 text-xl text-gray-500">
              {car.version}
            </p>

            <p className="mt-8 text-6xl font-extrabold text-red-600">
              {car.price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "BRL",
              })}
            </p>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                <Calendar className="mb-3 text-red-600" size={22} />
                <p className="text-sm text-gray-500">Ano</p>
                <p className="mt-1 text-lg font-bold">{car.year}</p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                <Gauge className="mb-3 text-red-600" size={22} />
                <p className="text-sm text-gray-500">Quilometragem</p>
                <p className="mt-1 text-lg font-bold">
                  {car.mileage.toLocaleString("pt-BR")} km
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                <Fuel className="mb-3 text-red-600" size={22} />
                <p className="text-sm text-gray-500">Combustível</p>
                <p className="mt-1 text-lg font-bold">
                  {car.fuel}
                </p>
              </div>

              <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition hover:shadow-md">
                <Settings2 className="mb-3 text-red-600" size={22} />
                <p className="text-sm text-gray-500">Câmbio</p>
                <p className="mt-1 text-lg font-bold">
                  {car.transmission}
                </p>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <a
                href={`https://wa.me/${whatsapp}?text=${whatsappMessage}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-xl bg-green-600 py-4 font-bold text-white transition hover:scale-[1.02] hover:bg-green-700"
              >
                <MessageCircle size={20} />
                Falar no WhatsApp
              </a>

              <a
                href={`/${slug}/financiamento/${car.id}`}
                className="flex items-center justify-center gap-2 rounded-xl border-2 border-red-600 py-4 font-bold text-red-600 transition hover:bg-red-600 hover:text-white"
              >
                <BadgeDollarSign size={20} />
                Simular financiamento
              </a>
            </div>
          </div>
        </div>

        <section className="mt-20 rounded-3xl bg-white p-12 shadow-xl">
          <h2 className="mb-8 text-4xl font-bold text-gray-900">
            Sobre o veículo
          </h2>

          <div className="prose prose-gray max-w-none whitespace-pre-line text-lg leading-9 text-gray-700">
            {car.description}
          </div>
        </section>
      </div>
    </main>
  );
}