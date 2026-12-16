import { updateColors } from "./actions";

import { ColorPicker } from "@/components/admin/ColorPicker";
import { SettingsForm } from "@/components/admin/settings/SettingsForm";
import { SettingsLayout } from "@/components/admin/settings/layout/SettingsLayout";

import { getSettingsData } from "@/lib/admin/getSettingsData";

export default async function ConfiguracaoCoresPage() {
  const { settings } = await getSettingsData();

  return (
    <SettingsLayout
      title="Aparência"
      description="Personalize as cores e a identidade visual da sua concessionária."
    >
      <SettingsForm action={updateColors}>
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow">
          <h2 className="text-xl font-bold">
            Tema do Site
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Personalize a identidade visual da sua concessionária.
          </p>

          <div className="mt-8 space-y-8">

            <div className="rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold">
                🎨 Aparência
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Personalize as principais cores do site.
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">

                <ColorPicker
                  label="Cor Primária"
                  description="Cor dos destaques do Hero."
                  name="primary_color"
                  defaultValue={settings?.primary_color ?? "#dc2626"}
                />

                <ColorPicker
                  label="Cor Secundária"
                  description="Reservado para futuras personalizações."
                  name="secondary_color"
                  defaultValue={settings?.secondary_color ?? "#111827"}
                />

                <ColorPicker
                  label="Cor dos Textos do Hero"
                  description="Título, descrição e badge do Hero."
                  name="text_color"
                  defaultValue={settings?.text_color ?? "#ffffff"}
                />

                <ColorPicker
                  label="Fundo da Navbar"
                  description="Cor de fundo da barra superior."
                  name="header_background"
                  defaultValue={settings?.header_background ?? "#ffffff"}
                />

                <ColorPicker
                  label="Texto da Navbar"
                  description="Links e textos da barra superior."
                  name="header_text_color"
                  defaultValue={settings?.header_text_color ?? "#111827"}
                />

              </div>
            </div>

            <div className="rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold">
                🔘 Botões
              </h3>

              <p className="mt-2 text-sm text-gray-500">
                Personalize os botões do Hero.
              </p>

              <div className="mt-6 grid gap-6 md:grid-cols-2">

                <ColorPicker
                  label="Fundo do Botão Principal"
                  name="button_primary_color"
                  defaultValue={settings?.button_primary_color ?? "#dc2626"}
                />

                <ColorPicker
                  label="Texto do Botão Principal"
                  name="button_primary_text"
                  defaultValue={settings?.button_primary_text ?? "#ffffff"}
                />

                <ColorPicker
                  label="Fundo do Botão Secundário"
                  name="button_secondary_color"
                  defaultValue={settings?.button_secondary_color ?? "#ffffff"}
                />

                <ColorPicker
                  label="Texto do Botão Secundário"
                  name="button_secondary_text"
                  defaultValue={settings?.button_secondary_text ?? "#111111"}
                />

                <ColorPicker
                  label="Borda do Botão Secundário"
                  name="button_secondary_border"
                  defaultValue={settings?.button_secondary_border ?? "#dc2626"}
                />

              </div>
            </div>

          </div>
        </div>
      </SettingsForm>
    </SettingsLayout>
  );
}