import { BannerSettings } from "@/components/admin/settings/BannerSettings";
import { SettingsForm } from "@/components/admin/settings/SettingsForm";
import { SettingsLayout } from "@/components/admin/settings/layout/SettingsLayout";

import { getSettingsData } from "@/lib/admin/getSettingsData";
import { updateBanner } from "./actions";

export default async function BannerPage() {
  const { settings } = await getSettingsData();

  return (
    <SettingsLayout
      title="Banner"
      description="Configure o banner promocional exibido no site."
    >
      <SettingsForm action={updateBanner}>
        <BannerSettings settings={settings} />
      </SettingsForm>
    </SettingsLayout>
  );
}