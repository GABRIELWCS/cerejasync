"use client";

import {
  MapPin,
  Phone,
  MessageCircle,
} from "lucide-react";

type ContactProps = {
  dealership: {
    phone: string | null;
    instagram: string |null;
    address: string | null;
  };

  title?: string | null;
  description?: string | null;
};

export function Contact({
  dealership,
  title,
  description,
}: ContactProps) {
  const phoneNumber = dealership.phone
    ? dealership.phone.replace(/\D/g, "")
    : "";

  return (
    <section
      id="contato"
      className="bg-gray-50 py-24"
    >
      <div className="mx-auto max-w-5xl px-6">

        {/* Cabeçalho */}

        <div className="text-center">

          <span className="text-sm font-semibold uppercase tracking-widest text-red-600">
            Contato
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            {title || "Entre em contato"}
          </h2>

          <p className="mt-4 text-lg text-gray-600">
            {description ||
              "Estamos prontos para ajudar você a encontrar o veículo ideal."}
          </p>

        </div>

        {/* Card */}

        <div className="mt-16 rounded-2xl bg-white p-10 shadow-lg">

          <div className="space-y-8">

            <div className="flex items-center gap-4">
              <MapPin className="text-red-600" />

              <div>
                <p className="font-semibold">
                  Endereço
                </p>

                <p className="text-gray-600">
                  {dealership.address || "-"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Phone className="text-red-600" />

              <div>
                <p className="font-semibold">
                  Telefone
                </p>

                <p className="text-gray-600">
                  {dealership.phone || "-"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <MessageCircle className="h-6 w-6 text-red-600" />

              <div>
                <p className="font-semibold">
                  Instagram
                </p>

                {dealership.instagram ? (
                  <a
                    href={`https://instagram.com/${dealership.instagram.replace("@", "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-red-600 hover:underline"
                  >
                    {dealership.instagram}
                  </a>
                ) : (
                  <p className="text-gray-600">
                    -
                  </p>
                )}
              </div>
            </div>

          </div>

          {phoneNumber && (
            <div className="mt-12 text-center">
              <a
                href={`https://wa.me/55${phoneNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 rounded-xl bg-red-600 px-8 py-4 font-semibold text-white transition hover:bg-red-700"
              >
                <MessageCircle size={22} />
                Falar no WhatsApp
              </a>
            </div>
          )}

        </div>

      </div>
    </section>
  );
}