"use client";

type AboutProps = {
  dealership: {
    name: string;
    about: string | null;
    opening_hours: string | null;
    address: string | null;
    phone: string | null;
    instagram: string | null;
  };

  title?: string | null;
};

export function About({
  dealership,
  title,
}: AboutProps) {
  return (
    <section
      id="sobre"
      className="bg-white py-24"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-2">

        {/* Texto */}
        <div>

          <span className="text-sm font-semibold uppercase tracking-widest text-red-600">
            {title || "Sobre a concessionária"}
          </span>

          <h2 className="mt-4 text-4xl font-bold text-gray-900">
            {dealership.name}
          </h2>

          <p className="mt-8 whitespace-pre-line text-lg leading-8 text-gray-600">
            {dealership.about ??
              "Adicione uma descrição da concessionária no painel administrativo."}
          </p>

        </div>

        {/* Informações */}
        <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-sm">

          <h3 className="text-2xl font-bold text-gray-900">
            Informações
          </h3>

          <div className="mt-8 space-y-6">

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
                Horário de funcionamento
              </p>

              <p className="mt-2 whitespace-pre-line text-gray-700">
                {dealership.opening_hours || "-"}
              </p>
            </div>

            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-red-600">
                Endereço
              </p>

              <p className="mt-2 text-gray-700">
                {dealership.address || "-"}
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}