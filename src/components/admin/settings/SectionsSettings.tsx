type Props = {
  settings: {
    featured_title: string | null;
    featured_description: string | null;

    inventory_title: string | null;
    inventory_description: string | null;

    about_title: string | null;

    contact_title: string | null;
    contact_description: string | null;
  };
};

export function SectionsSettings({ settings }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow">
      <h2 className="text-xl font-bold">
        Textos das Seções
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Personalize os títulos e descrições das principais seções do seu site.
      </p>

      <div className="mt-8 space-y-10">

        {/* ================= Destaques ================= */}

        <div>
          <h3 className="text-lg font-semibold">
            ⭐ Destaques
          </h3>

          <div className="mt-4 grid gap-6">
            <div>
              <label className="mb-2 block font-medium">
                Título
              </label>

              <input
                name="featured_title"
                defaultValue={
                  settings.featured_title ??
                  "Veículos em destaque"
                }
                placeholder="Ex.: Veículos em destaque"
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Descrição
              </label>

              <textarea
                name="featured_description"
                rows={3}
                defaultValue={
                  settings.featured_description ??
                  "Confira algumas oportunidades selecionadas especialmente para você."
                }
                placeholder="Ex.: Confira algumas oportunidades selecionadas especialmente para você."
                className="w-full rounded-lg border p-3"
              />
            </div>
          </div>
        </div>

        {/* ================= Estoque ================= */}

        <div>
          <h3 className="text-lg font-semibold">
            🚗 Estoque
          </h3>

          <div className="mt-4 grid gap-6">
            <div>
              <label className="mb-2 block font-medium">
                Título
              </label>

              <input
                name="inventory_title"
                defaultValue={
                  settings.inventory_title ??
                  "Nosso Estoque"
                }
                placeholder="Ex.: Nosso Estoque"
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Descrição
              </label>

              <textarea
                name="inventory_description"
                rows={3}
                defaultValue={
                  settings.inventory_description ??
                  "Encontre o veículo ideal entre todos os modelos disponíveis."
                }
                placeholder="Ex.: Encontre o veículo ideal entre todos os modelos disponíveis."
                className="w-full rounded-lg border p-3"
              />
            </div>
          </div>
        </div>

        {/* ================= Sobre ================= */}

        <div>
          <h3 className="text-lg font-semibold">
            🏢 Sobre
          </h3>

          <div className="mt-4">
            <label className="mb-2 block font-medium">
              Título
            </label>

            <input
              name="about_title"
              defaultValue={
                settings.about_title ??
                "Sobre a concessionária"
              }
              placeholder="Ex.: Sobre a concessionária"
              className="w-full rounded-lg border p-3"
            />

            <p className="mt-2 text-sm text-gray-500">
              A descrição desta seção utiliza automaticamente o texto informado
              em <strong>Configurações → Geral → Sobre a concessionária</strong>.
            </p>
          </div>
        </div>

        {/* ================= Contato ================= */}

        <div>
          <h3 className="text-lg font-semibold">
            📞 Contato
          </h3>

          <div className="mt-4 grid gap-6">
            <div>
              <label className="mb-2 block font-medium">
                Título
              </label>

              <input
                name="contact_title"
                defaultValue={
                  settings.contact_title ??
                  "Entre em contato"
                }
                placeholder="Ex.: Entre em contato"
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Descrição
              </label>

              <textarea
                name="contact_description"
                rows={3}
                defaultValue={
                  settings.contact_description ??
                  "Nossa equipe está pronta para ajudar você a encontrar o veículo ideal."
                }
                placeholder="Ex.: Nossa equipe está pronta para ajudar você a encontrar o veículo ideal."
                className="w-full rounded-lg border p-3"
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}