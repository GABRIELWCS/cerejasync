"use client";

import Image from "next/image";
import { useDealership } from "@/context/dealership-context";

export function Banner() {
  const { dealership } = useDealership();

  const settings = dealership.dealership_settings;

  if (!settings?.banner_image) {
    return null;
  }

  const handleClick = () => {
    if (!settings.banner_button_link) return;

    if (settings.banner_button_link.startsWith("#")) {
      document
        .getElementById(
          settings.banner_button_link.replace("#", "")
        )
        ?.scrollIntoView({
          behavior: "smooth",
        });

      return;
    }

    window.open(settings.banner_button_link, "_blank");
  };

  return (
    <section className="relative overflow-hidden py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="relative overflow-hidden rounded-3xl">

          <Image
            src={settings.banner_image}
            alt="Banner"
            fill
            sizes="100vw"
            className="object-cover"
          />

          <div className="absolute inset-0 bg-black/60" />

          <div className="relative z-10 flex min-h-[420px] items-center px-8 py-14 lg:px-20">
            <div className="max-w-2xl">

              {settings.banner_title && (
                <h2 className="text-4xl font-bold text-white lg:text-6xl">
                  {settings.banner_title}
                </h2>
              )}

              {settings.banner_description && (
                <p className="mt-6 text-lg leading-8 text-zinc-200">
                  {settings.banner_description}
                </p>
              )}

              {settings.banner_button_text && (
                <button
                  onClick={handleClick}
                  className="mt-10 rounded-xl bg-red-600 px-8 py-4 font-semibold text-white transition hover:bg-red-700"
                >
                  {settings.banner_button_text}
                </button>
              )}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}