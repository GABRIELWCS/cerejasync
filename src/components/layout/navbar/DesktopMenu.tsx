"use client";

import { useDealership } from "@/context/dealership-context";

interface DesktopMenuProps {
  phone: string | null;
  activeSection: string;
}

export function DesktopMenu({
  phone,
  activeSection,
}: DesktopMenuProps) {
  const { dealership } = useDealership();

  const settings = dealership.dealership_settings;

  const linkColor =
    settings?.header_text_color ?? "#1f2937";

  const activeColor =
    settings?.primary_color ?? "#dc2626";

  const phoneNumber = phone?.replace(/\D/g, "") ?? "";

  return (
    <div className="hidden items-center gap-8 lg:flex">
      <nav className="flex items-center gap-8">
        <a
          href="#inicio"
          className={`transition ${
            activeSection === "inicio"
              ? "font-semibold"
              : ""
          }`}
          style={{
            color:
              activeSection === "inicio"
                ? activeColor
                : linkColor,
          }}
        >
          Início
        </a>

        <a
          href="#destaques"
          className={`transition ${
            activeSection === "destaques"
              ? "font-semibold"
              : ""
          }`}
          style={{
            color:
              activeSection === "destaques"
                ? activeColor
                : linkColor,
          }}
        >
          Destaques
        </a>

        <a
          href="#estoque"
          className={`transition ${
            activeSection === "estoque"
              ? "font-semibold"
              : ""
          }`}
          style={{
            color:
              activeSection === "estoque"
                ? activeColor
                : linkColor,
          }}
        >
          Estoque
        </a>

        <a
          href="#sobre"
          className={`transition ${
            activeSection === "sobre"
              ? "font-semibold"
              : ""
          }`}
          style={{
            color:
              activeSection === "sobre"
                ? activeColor
                : linkColor,
          }}
        >
          Sobre
        </a>

        <a
          href="#contato"
          className={`transition ${
            activeSection === "contato"
              ? "font-semibold"
              : ""
          }`}
          style={{
            color:
              activeSection === "contato"
                ? activeColor
                : linkColor,
          }}
        >
          Contato
        </a>
      </nav>

      {phoneNumber && (
        <a
          href={`https://wa.me/55${phoneNumber}`}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            color: activeColor,
          }}
        >
          Fale conosco
        </a>
      )}
    </div>
  );
}