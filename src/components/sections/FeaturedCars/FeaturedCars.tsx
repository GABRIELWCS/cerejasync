"use client";

import Image from "next/image";
import Link from "next/link";
import { Calendar } from "lucide-react";

type Car = {
  id: number;
  brand: string;
  model: string;
  version: string;
  year: number;
  price: number;
  image: string | null;
};

interface FeaturedCarsProps {
  cars: Car[];
  slug: string;

  title?: string | null;
  description?: string | null;
}

export function FeaturedCars({
  cars,
  slug,
  title,
  description,
}: FeaturedCarsProps) {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-6">
        <div className="mb-16 text-center">
          <h2 className="text-4xl font-bold text-gray-900">
            {title || "Veículos em destaque"}
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            {description || "Confira algumas oportunidades selecionadas."}
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {cars.map((car) => (
            <Link
              key={car.id}
              href={`/${slug}/veiculo/${car.id}`}
              className="group block overflow-hidden rounded-2xl bg-white shadow-md transition-all duration-500 hover:-translate-y-3 hover:shadow-[0_20px_50px_rgba(0,0,0,0.18)]"
            >
              {/* Imagem */}
              <div className="relative overflow-hidden">
                <Image
                  src={car.image || "/images/no-image.jpg"}
                  alt={`${car.brand} ${car.model}`}
                  width={800}
                  height={600}
                  className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  unoptimized
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="absolute left-3 top-3">
                  <span className="flex items-center gap-1 rounded-full bg-black/70 px-3 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
                    <Calendar size={11} />
                    {car.year}
                  </span>
                </div>

                <div className="absolute right-3 top-3">
                  <span className="rounded-full bg-emerald-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow-lg">
                    Disponível
                  </span>
                </div>
              </div>

              <div className="p-6">
                <span className="inline-flex items-center rounded-full bg-red-600 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-all duration-300 group-hover:scale-105">
                  ⭐ Destaque
                </span>

                <h3 className="mt-4 text-2xl font-bold text-gray-900">
                  {car.brand} {car.model}
                </h3>

                <p className="mt-2 line-clamp-2 text-sm text-gray-500">
                  {car.version}
                </p>

                <p className="mt-6 text-3xl font-bold text-red-600">
                  {car.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </p>

                <div className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gray-900 py-3 font-semibold text-white transition-all duration-300 group-hover:bg-red-600">
                  <span>Ver detalhes</span>

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}