type Props = {
  settings: {
    hero_badge: string | null;
    hero_description: string | null;
    hero_button_primary: string | null;
    hero_button_primary_link: string | null;
    hero_button_secondary: string | null;
    hero_button_secondary_link: string | null;
  };
};

export function HeroSettings({ settings }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow">
      <h2 className="text-xl font-bold">
        Hero do Site
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Configure as informações exibidas no banner principal do site.
      </p>

      <div className="mt-6 grid gap-6">
        <div>
          <label className="mb-2 block font-medium">
            Badge
          </label>

          <input
            name="hero_badge"
            defaultValue={settings?.hero_badge ?? ""}
            placeholder="Ex.: São José dos Campos/SP"
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Descrição
          </label>

          <textarea
            name="hero_description"
            defaultValue={settings?.hero_description ?? ""}
            rows={4}
            placeholder="Ex.: Encontre o veículo ideal para você com segurança e qualidade."
            className="w-full rounded-lg border p-3"
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-medium">
              Botão Principal
            </label>

            <input
              name="hero_button_primary"
              defaultValue={settings?.hero_button_primary ?? ""}
              placeholder="Ex.: Ver estoque"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Link do Botão Principal
            </label>

            <input
              name="hero_button_primary_link"
              defaultValue={settings?.hero_button_primary_link ?? ""}
              placeholder="#estoque"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Botão Secundário
            </label>

            <input
              name="hero_button_secondary"
              defaultValue={settings?.hero_button_secondary ?? ""}
              placeholder="Ex.: Fale conosco"
              className="w-full rounded-lg border p-3"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Link do Botão Secundário
            </label>

            <input
              name="hero_button_secondary_link"
              defaultValue={settings?.hero_button_secondary_link ?? ""}
              placeholder="#contato"
              className="w-full rounded-lg border p-3"
            />
          </div>
        </div>
      </div>
    </div>
  );
}