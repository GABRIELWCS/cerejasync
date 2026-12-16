"use client";

import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";

import { CarsTable } from "./CarsTable";

type Car = {
  id: number;
  brand: string;
  model: string;
  version: string;
  year: number;
  price: number;
  image: string;
  featured: boolean;
  sold: boolean;
};

type Props = {
  cars: Car[];
};

export function EstoqueContent({ cars }: Props) {
  const searchParams = useSearchParams();

  const initialSearch = searchParams.get("search") ?? "";

  const [search, setSearch] = useState(initialSearch);

  const filteredCars = useMemo(() => {
    const term = search.toLowerCase();

    return cars.filter((car) => {
      const fullName =
        `${car.brand} ${car.model} ${car.version}`.toLowerCase();

      return (
        fullName.includes(term) ||
        car.brand.toLowerCase().includes(term) ||
        car.model.toLowerCase().includes(term) ||
        car.version.toLowerCase().includes(term) ||
        String(car.year).includes(term)
      );
    });
  }, [cars, search]);

  return (
    <div className="space-y-6">
      <input
        type="text"
        placeholder="🔍 Pesquisar veículo..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="w-full rounded-xl border border-gray-300 px-5 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
      />

      <CarsTable cars={filteredCars} />
    </div>
  );
}