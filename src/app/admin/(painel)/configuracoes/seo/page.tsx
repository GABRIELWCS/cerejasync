import { SettingsLayout } from "@/components/admin/settings/layout/SettingsLayout";
import { SettingsForm } from "@/components/admin/settings/SettingsForm";

import { getSettingsData } from "@/lib/admin/getSettingsData";
import { updateSeo } from "./actions";

export default async function SeoPage() {
  const { settings, dealership } = await getSettingsData();

  const canonicalUrl = `https://${dealership.slug}.cerejasync.com`;

  return (
    <SettingsLayout
      title="SEO"
      description="Configure as informações que aparecerão no Google e nas redes sociais."
    >
      <SettingsForm action={updateSeo}>
        <div className="rounded-2xl border border-gray-200 bg-white p-8 shadow">
          <h2 className="text-xl font-bold">
            SEO do Site
          </h2>

          <p className="mt-2 text-sm text-gray-500">
            Personalize como sua concessionária será exibida nos mecanismos de
            busca e quando o site for compartilhado nas redes sociais.
          </p>

          <div className="mt-8 space-y-6">
            <div>
              <label className="mb-2 block font-medium">
                Título do Site
              </label>

              <input
                name="seo_title"
                defaultValue={settings?.seo_title ?? ""}
                placeholder="Ex.: MR Valle Seminovos"
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Meta Description
              </label>

              <textarea
                rows={4}
                name="seo_description"
                defaultValue={settings?.seo_description ?? ""}
                placeholder="Ex.: Encontre os melhores veículos seminovos com garantia e procedência."
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Palavras-chave
              </label>

              <input
                name="seo_keywords"
                defaultValue={settings?.seo_keywords ?? ""}
                placeholder="carros, seminovos, suv, hatch..."
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Autor
              </label>

              <input
                name="seo_author"
                defaultValue={settings?.seo_author ?? ""}
                placeholder="Ex.: CerejaSync"
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Cidade
              </label>

              <input
                name="seo_city"
                defaultValue={settings?.seo_city ?? ""}
                placeholder="Ex.: São José dos Campos/SP"
                className="w-full rounded-lg border p-3"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between">
                <label className="block font-medium">
                  URL Canônica
                </label>

                <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                  Automática
                </span>
              </div>

              <input
                value={canonicalUrl}
                readOnly
                className="w-full rounded-lg border bg-gray-50 p-3 text-gray-600"
              />

              <p className="mt-2 text-sm text-gray-500">
                Esta URL é gerada automaticamente pelo CerejaSync para garantir
                que o Google reconheça o endereço oficial do seu site.
              </p>
            </div>

            <div>
              <label className="mb-2 block font-medium">
                Indexação do Google
              </label>

              <select
                name="seo_robots"
                defaultValue={settings?.seo_robots ?? "index,follow"}
                className="w-full rounded-lg border p-3"
              >
                <option value="index,follow">
                  Permitir indexação (Recomendado)
                </option>

                <option value="noindex,nofollow">
                  Não indexar o site
                </option>
              </select>

              <p className="mt-2 text-sm text-gray-500">
                Desative apenas se desejar impedir que o Google exiba seu site
                nos resultados de pesquisa.
              </p>
            </div>
          </div>
        </div>
      </SettingsForm>
    </SettingsLayout>
  );
}