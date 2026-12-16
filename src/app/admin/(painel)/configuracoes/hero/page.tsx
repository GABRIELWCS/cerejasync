import { HeroSettings } from "@/components/admin/settings/HeroSettings";
import { SettingsForm } from "@/components/admin/settings/SettingsForm";
import { SettingsLayout } from "@/components/admin/settings/layout/SettingsLayout";

import { getSettingsData } from "@/lib/admin/getSettingsData";
import { updateHero } from "./actions";

export default async function HeroPage() {
  const { settings } = await getSettingsData();

  return (
    <SettingsLayout
      title="Hero"
      description="Configure o conteúdo exibido na primeira seção do seu site."
    >
      <SettingsForm action={updateHero}>
        <HeroSettings settings={settings} />
      </SettingsForm>
    </SettingsLayout>
  );
}