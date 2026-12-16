"use client";

import { useState } from "react";

type Car = {
  brand: string;
  model: string;
  year: number;
  price: number;
};

interface SearchProps {
  cars: Car[];
  onSearch: (filters: {
    brand: string;
    model: string;
    year: string;
    price: string;
  }) => void;
}

export function Search({
  cars,
  onSearch,
}: SearchProps) {
  const [selectedBrand, setSelectedBrand] = useState("");
  const [selectedModel, setSelectedModel] = useState("");
  const [selectedYear, setSelectedYear] = useState("");
  const [selectedPrice, setSelectedPrice] = useState("");

  // Marcas
  const brands = [...new Set(cars.map((car) => car.brand))].sort();

  // Modelos
  const models = [
    ...new Set(
      cars
        .filter(
          (car) =>
            selectedBrand === "" ||
            car.brand === selectedBrand
        )
        .map((car) => car.model)
    ),
  ].sort();

  // Anos
  const years = [...new Set(cars.map((car) => car.year))].sort(
    (a, b) => b - a
  );

  // Faixas de preço
  const priceRanges = [
    { label: "Até R$ 50.000", value: "0-50000" },
    { label: "R$ 50.000 - 100.000", value: "50000-100000" },
    { label: "R$ 100.000 - 150.000", value: "100000-150000" },
    { label: "R$ 150.000 - 200.000", value: "150000-200000" },
    { label: "Acima de R$ 200.000", value: "200000+" },
  ];

  function handleSearch() {
    onSearch({
      brand: selectedBrand,
      model: selectedModel,
      year: selectedYear,
      price: selectedPrice,
    });

    document
      .getElementById("estoque")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  function handleClear() {
    setSelectedBrand("");
    setSelectedModel("");
    setSelectedYear("");
    setSelectedPrice("");

    onSearch({
      brand: "",
      model: "",
      year: "",
      price: "",
    });

    document
      .getElementById("estoque")
      ?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-xl">

          <h2 className="mb-8 text-center text-3xl font-bold text-gray-900">
            Encontre seu próximo veículo
          </h2>

          <div className="grid gap-4 md:grid-cols-6">

            {/* Marca */}
            <select
              value={selectedBrand}
              onChange={(e) => {
                setSelectedBrand(e.target.value);
                setSelectedModel("");
              }}
              className="rounded-lg border p-4"
            >
              <option value="">Marca</option>

              {brands.map((brand) => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            {/* Modelo */}
            <select
              value={selectedModel}
              onChange={(e) => setSelectedModel(e.target.value)}
              className="rounded-lg border p-4"
            >
              <option value="">Modelo</option>

              {models.map((model) => (
                <option key={model} value={model}>
                  {model}
                </option>
              ))}
            </select>

            {/* Ano */}
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="rounded-lg border p-4"
            >
              <option value="">Ano</option>

              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>

            {/* Preço */}
            <select
              value={selectedPrice}
              onChange={(e) => setSelectedPrice(e.target.value)}
              className="rounded-lg border p-4"
            >
              <option value="">Preço</option>

              {priceRanges.map((range) => (
                <option key={range.value} value={range.value}>
                  {range.label}
                </option>
              ))}
            </select>

            {/* Pesquisar */}
            <button
              onClick={handleSearch}
              className="rounded-lg bg-red-600 px-6 py-4 font-semibold text-white transition hover:bg-red-700"
            >
              Pesquisar
            </button>

            {/* Limpar */}
            <button
              onClick={handleClear}
              className="rounded-lg border border-gray-300 bg-white px-6 py-4 font-semibold text-gray-700 transition hover:bg-gray-100"
            >
              Limpar
            </button>

          </div>

        </div>
      </div>
    </section>
  );
}