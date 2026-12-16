"use client";

import { useMemo, useState } from "react";

import {
  DealershipProvider,
  type Dealership,
} from "@/context/dealership-context";

import { Banner } from "@/components/sections/banner/Banner";
import { Navbar } from "@/components/layout/navbar";
import { Hero } from "@/components/sections/Hero";
import { Search } from "@/components/sections/Search";
import { FeaturedCars } from "@/components/sections/FeaturedCars";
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
  featuredCars: Car[];
  inventoryCars: Car[];
}

export function DealershipContent({
  dealership,
  featuredCars,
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
      if (filters.brand && car.brand !== filters.brand) {
        return false;
      }

      if (filters.model && car.model !== filters.model) {
        return false;
      }

      if (filters.year && car.year !== Number(filters.year)) {
        return false;
      }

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

  const settings = dealership.dealership_settings;

  return (
    <DealershipProvider dealership={dealership}>
      <Navbar />

      <section id="inicio">
        <Hero />
      </section>

      <Banner />

      <section id="destaques">
        <FeaturedCars
          cars={featuredCars}
          slug={dealership.slug}
          title={settings?.featured_title}
          description={settings?.featured_description}
        />
      </section>

      <Search
        cars={inventoryCars}
        onSearch={setFilters}
      />

      <section id="estoque">
        <Inventory
          cars={filteredCars}
          slug={dealership.slug}
          showViewAllButton
          title={settings?.inventory_title}
          description={settings?.inventory_description}
        />
      </section>

      <section id="sobre">
        <About
          dealership={dealership}
          title={settings?.about_title}
        />
      </section>

      <section id="contato">
        <Contact
          dealership={dealership}
          title={settings?.contact_title}
          description={settings?.contact_description}
        />
      </section>
    </DealershipProvider>
  );
}