"use client";

import Image from "next/image";
import { useDealership } from "@/context/dealership-context";

export function Hero() {
  const { dealership } = useDealership();

  const settings = dealership.dealership_settings;

  const primaryColor =
    settings?.primary_color ?? "#dc2626";

  const textColor =
    settings?.text_color ?? "#ffffff";

  const primaryButtonColor =
    settings?.button_primary_color ??
    settings?.primary_color ??
    "#dc2626";

  const primaryButtonText =
    settings?.button_primary_text ?? "#ffffff";

  const secondaryButtonColor =
    settings?.button_secondary_color ?? "transparent";

  const secondaryButtonText =
    settings?.button_secondary_text ?? "#ffffff";

  const secondaryButtonBorder =
    settings?.button_secondary_border ??
    settings?.primary_color ??
    "#ffffff";

  const scrollToStock = () => {
    document
      .getElementById("estoque")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const openPrimaryButton = () => {
    const link = settings?.hero_button_primary_link;

    if (!link) {
      scrollToStock();
      return;
    }

    if (link.startsWith("#")) {
      document
        .getElementById(link.replace("#", ""))
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    window.open(link, "_blank");
  };

  const openSecondaryButton = () => {
    const link = settings?.hero_button_secondary_link;

    if (!link) {
      // Se não houver telefone cadastrado, não faz nada
      if (!dealership.phone) {
        return;
      }

      window.open(
        `https://wa.me/55${dealership.phone.replace(/\D/g, "")}`,
        "_blank"
      );
      return;
    }

    if (link.startsWith("#")) {
      document
        .getElementById(link.replace("#", ""))
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }

    window.open(link, "_blank");
  };

  return (
    <section className="relative h-[90vh] overflow-hidden">
      <Image
        src={dealership.hero_image ?? "/images/default-hero.jpg"}
        alt="Veículo em destaque"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/40" />

      <div className="relative z-10 mx-auto flex h-full max-w-screen-xl items-center px-10 lg:px-16">
        <div className="max-w-3xl animate-fade-up">
          {settings?.hero_badge && (
            <span
              className="rounded-full px-4 py-2 text-sm font-semibold uppercase tracking-wider"
              style={{
                backgroundColor: primaryColor,
                color: textColor,
              }}
            >
              {settings.hero_badge}
            </span>
          )}

          <h1
            className="mt-6 text-5xl font-extrabold leading-tight md:text-7xl"
            style={{
              color: textColor,
            }}
          >
            {dealership.name}
          </h1>

          <p
            className="mt-6 max-w-2xl text-xl leading-relaxed"
            style={{
              color: textColor,
            }}
          >
            {settings?.hero_description ??
              "Encontre o veículo ideal para você com segurança e qualidade."}
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <button
              onClick={openPrimaryButton}
              className="rounded-lg px-8 py-4 font-semibold transition duration-300 hover:opacity-90"
              style={{
                backgroundColor: primaryButtonColor,
                color: primaryButtonText,
              }}
            >
              {settings?.hero_button_primary ?? "Ver estoque"}
            </button>

            <button
              onClick={openSecondaryButton}
              className="rounded-lg border px-8 py-4 font-semibold transition duration-300 hover:opacity-90"
              style={{
                backgroundColor: secondaryButtonColor,
                color: secondaryButtonText,
                borderColor: secondaryButtonBorder,
              }}
            >
              {settings?.hero_button_secondary ?? "Fale conosco"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}