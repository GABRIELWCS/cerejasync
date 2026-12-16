import { SectionsSettings } from "@/components/admin/settings/SectionsSettings";
import { SettingsForm } from "@/components/admin/settings/SettingsForm";
import { SettingsLayout } from "@/components/admin/settings/layout/SettingsLayout";

import { getSettingsData } from "@/lib/admin/getSettingsData";
import { updateComponents } from "./actions";

export default async function ComponentesPage() {
  const { settings } = await getSettingsData();

  return (
    <SettingsLayout
      title="Componentes"
      description="Configure os títulos e descrições das seções do site."
    >
      <SettingsForm action={updateComponents}>
        <SectionsSettings settings={settings} />
      </SettingsForm>
    </SettingsLayout>
  );
}