type Props = {
  dealership: {
    name: string;
    slug: string;
    email: string;
    phone: string;
    instagram: string;
    address: string;
    opening_hours: string | null;
    about: string | null;
  };
};

export function GeneralSettings({ dealership }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow">
      <h2 className="text-xl font-bold">
        Dados da Empresa
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Informações básicas da concessionária.
      </p>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 block font-medium">
            Nome da concessionária
          </label>

          <input
            name="name"
            defaultValue={dealership.name}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Slug
          </label>

          <input
            value={dealership.slug}
            readOnly
            className="w-full rounded-lg border bg-gray-100 p-3 text-gray-500"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            E-mail
          </label>

          <input
            value={dealership.email}
            readOnly
            className="w-full rounded-lg border bg-gray-100 p-3 text-gray-500"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            WhatsApp
          </label>

          <input
            name="phone"
            defaultValue={dealership.phone}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Instagram
          </label>

          <input
            name="instagram"
            defaultValue={dealership.instagram}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Endereço
          </label>

          <input
            name="address"
            defaultValue={dealership.address}
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block font-medium">
            Horário de funcionamento
          </label>

          <input
            name="opening_hours"
            defaultValue={dealership.opening_hours ?? ""}
            placeholder="Segunda à Sexta • 08:00 às 18:00"
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block font-medium">
            Sobre a concessionária
          </label>

          <textarea
            name="about"
            defaultValue={dealership.about ?? ""}
            rows={6}
            className="w-full rounded-lg border p-3"
            placeholder="Conte um pouco sobre a empresa..."
          />
        </div>
      </div>
    </div>
  );
}