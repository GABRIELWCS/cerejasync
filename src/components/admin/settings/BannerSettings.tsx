type Props = {
  settings: {
    banner_title: string | null;
    banner_description: string | null;
    banner_button_text: string | null;
    banner_button_link: string | null;
  };
};

export function BannerSettings({ settings }: Props) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow">
      <h2 className="text-xl font-bold">
        Banner Promocional
      </h2>

      <p className="mt-1 text-sm text-gray-500">
        Configure o banner exibido abaixo do Hero.
      </p>

      <div className="mt-6 grid gap-6">
        <div>
          <label className="mb-2 block font-medium">
            Título
          </label>

          <input
            name="banner_title"
            defaultValue={settings.banner_title ?? ""}
            className="w-full rounded-lg border p-3"
            placeholder="Ex.: As melhores ofertas da região"
          />
        </div>

        <div>
          <label className="mb-2 block font-medium">
            Descrição
          </label>

          <textarea
            name="banner_description"
            defaultValue={settings.banner_description ?? ""}
            rows={4}
            className="w-full rounded-lg border p-3"
            placeholder="Descreva a promoção ou campanha."
          />
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div>
            <label className="mb-2 block font-medium">
              Texto do Botão
            </label>

            <input
              name="banner_button_text"
              defaultValue={settings.banner_button_text ?? ""}
              className="w-full rounded-lg border p-3"
              placeholder="Ex.: Ver estoque"
            />
          </div>

          <div>
            <label className="mb-2 block font-medium">
              Link do Botão
            </label>

            <input
              name="banner_button_link"
              defaultValue={settings.banner_button_link ?? ""}
              className="w-full rounded-lg border p-3"
              placeholder="#estoque"
            />
          </div>
        </div>
      </div>
    </div>
  );
}