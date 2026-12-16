"use client";

import { createContext, useContext, ReactNode } from "react";

export interface DealershipSettings {
  id: string;
  dealership_id: string;

  // Aparência
  primary_color: string | null;
  secondary_color: string | null;

  header_background: string | null;
  header_text_color: string |null;

  text_color: string | null;

  button_primary_color: string | null;
  button_primary_text: string | null;

  button_secondary_color: string | null;
  button_secondary_text: string | null;
  button_secondary_border: string | null;

  // Hero
  hero_badge: string | null;
  hero_description: string |null;

  hero_button_primary: string | null;
  hero_button_primary_link: string | null;

  hero_button_secondary: string | null;
  hero_button_secondary_link: string | null;

  // Banner
  banner_image: string | null;
  banner_title: string | null;
  banner_description: string | null;
  banner_button_text: string | null;
  banner_button_link: string | null;

  // Sessões
  featured_title?: string | null;
  featured_description?: string | null;

  inventory_title?: string | null;
  inventory_description?: string | null;

  about_title?: string | null;

  contact_title?: string | null;
  contact_description?: string | null;
}

export interface Dealership {
  id: string;
  slug: string;
  name: string;

  logo: string | null;
  hero_image: string | null;

  phone: string | null;
  email: string | null;
  address: string | null;
  instagram: string | null;

  about: string | null;
  opening_hours: string | null;

  dealership_settings: DealershipSettings | null;

  [key: string]: unknown;
}

const DealershipContext = createContext<Dealership | null>(null);

interface ProviderProps {
  dealership: Dealership;
  children: ReactNode;
}

export function DealershipProvider({
  dealership,
  children,
}: ProviderProps) {
  return (
    <DealershipContext.Provider value={dealership}>
      {children}
    </DealershipContext.Provider>
  );
}

export function useDealership() {
  const dealership = useContext(DealershipContext);

  if (!dealership) {
    throw new Error(
      "useDealership deve ser usado dentro de DealershipProvider"
    );
  }

  return { dealership };
}