"use client";

import { useMemo, useState } from "react";

import {
  DealershipProvider,
  type Dealership,
} from "@/context/dealership-context";

import { Navbar } from "@/components/layout/navbar";
import { Search } from "@/components/sections/Search";
import { Inventory } from "@/components/sections/Inventory/Inventory";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";

type Car = {
  id: number;
  brand: string;
  model: string;
  version: string;
  year: number;
  price: number;
  image: string | null;
};

type Filters = {
  brand: string;
  model: string;
  year: string;
  price: string;
};

interface Props {
  dealership: Dealership;
  inventoryCars: Car[];
}

export function EstoqueContent({
  dealership,
  inventoryCars,
}: Props) {
  const [filters, setFilters] = useState<Filters>({
    brand: "",
    model: "",
    year: "",
    price: "",
  });

  const filteredCars = useMemo(() => {
    return inventoryCars.filter((car) => {
      if (filters.brand && car.brand !== filters.brand) return false;

      if (filters.model && car.model !== filters.model) return false;

      if (filters.year && car.year !== Number(filters.year)) return false;

      if (filters.price) {
        const price = car.price;

        switch (filters.price) {
          case "0-50000":
            if (price > 50000) return false;
            break;

          case "50000-100000":
            if (price < 50000 || price > 100000) return false;
            break;

          case "100000-150000":
            if (price < 100000 || price > 150000) return false;
            break;

          case "150000-200000":
            if (price < 150000 || price > 200000) return false;
            break;

          case "200000+":
            if (price < 200000) return false;
            break;
        }
      }

      return true;
    });
  }, [filters, inventoryCars]);

  return (
    <DealershipProvider dealership={dealership}>
      <Navbar />

      <section className="border-b border-gray-200 bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <span className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">
            Catálogo Completo
          </span>

          <h1 className="mt-4 text-5xl font-extrabold text-gray-900">
            Nosso Estoque
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-600">
            Encontre o veículo ideal para você. Navegue por nossa seleção
            completa de veículos disponíveis e utilize os filtros para
            encontrar exatamente o que procura.
          </p>

          <div className="mt-10 inline-flex items-center rounded-full bg-red-600 px-6 py-3 text-white shadow-lg">
            <span className="font-semibold">
              {filteredCars.length} veículo
              {filteredCars.length !== 1 ? "s" : ""} encontrado
              {filteredCars.length !== 1 ? "s" : ""}
            </span>
          </div>
        </div>
      </section>

      <Search
        cars={inventoryCars}
        onSearch={setFilters}
      />

      <Inventory
        cars={filteredCars}
        slug={dealership.slug}
      />

      <About dealership={dealership} />

      <Contact dealership={dealership} />
    </DealershipProvider>
  );
}