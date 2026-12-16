"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { uploadImage } from "@/app/actions/uploadImage";
import { updateDealership } from "@/app/admin/(painel)/configuracoes/actions";

import { GeneralSettings } from "./settings/GeneralSettings";
import { BrandingSettings } from "./settings/BrandingSettings";
import { SettingsNavigation } from "./settings/SettingsNavigation";

type Dealership = {
  id: string;
  name: string;
  slug: string;
  email: string;

  phone: string;
  instagram: string;
  address: string;

  about: string;
  opening_hours: string;

  logo: string | null;
  hero_image: string | null;
};

type DealershipSettings = {
  id: string;
  dealership_id: string;

  primary_color: string;
  secondary_color: string;

  hero_badge: string | null;
  hero_description: string | null;

  hero_button_primary: string | null;
  hero_button_primary_link: string | null;

  hero_button_secondary: string | null;
  hero_button_secondary_link: string | null;

  banner_image: string | null;
  banner_title: string | null;
  banner_description: string | null;

  banner_button_text: string | null;
  banner_button_link: string | null;

  featured_title: string | null;
  featured_description: string | null;

  inventory_title: string | null;
  inventory_description: string | null;

  about_title: string | null;

  contact_title: string | null;
  contact_description: string | null;

  header_background: string;
  header_text_color: string;

  button_primary_color: string;
  button_primary_text: string;

  button_secondary_color: string;
  button_secondary_text: string;
  button_secondary_border: string;
};

type SettingsFormProps = {
  dealership: Dealership;
  settings: DealershipSettings;
};

export function SettingsForm({
  dealership,
  settings,
}: SettingsFormProps) {
  const router = useRouter();

  const [logo, setLogo] = useState<File | null>(null);
  const [hero, setHero] = useState<File | null>(null);
  const [banner, setBanner] = useState<File | null>(null);

  const [saving, setSaving] = useState(false);

  async function handleSubmit(formData: FormData) {
    setSaving(true);

    const loadingToast = toast.loading("Salvando alterações...", {
      description: "Isso pode levar alguns segundos.",
    });

    try {
      let logoUrl: string | undefined;
      let heroUrl: string | undefined;
      let bannerUrl: string | undefined;

      if (logo) {
        logoUrl = await uploadImage(logo, "logos");
      }

      if (hero) {
        heroUrl = await uploadImage(hero, "hero");
      }

      if (banner) {
        bannerUrl = await uploadImage(banner, "banners");
      }

      const result = await updateDealership(formData, {
        logo: logoUrl,
        hero: heroUrl,
        banner: bannerUrl,
      });

      toast.dismiss(loadingToast);

      if (!result?.success) {
        throw new Error("Falha ao salvar.");
      }

      toast.success("Configurações salvas com sucesso!", {
        description: "As alterações já estão disponíveis no site.",
        duration: 4000,
      });

      router.refresh();
    } catch (error) {
      toast.dismiss(loadingToast);

      console.error(error);

      toast.error("Erro ao salvar configurações.", {
        description: "Verifique sua conexão e tente novamente.",
      });
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="max-w-5xl">
      <h1 className="text-3xl font-bold">
        Configurações
      </h1>

      <p className="mt-2 text-gray-500">
        Gerencie as informações da sua concessionária.
      </p>

      <SettingsNavigation />

      <form
        action={handleSubmit}
        className="space-y-8"
      >
        <GeneralSettings dealership={dealership} />

        <BrandingSettings
          dealership={dealership}
          settings={settings}
          setLogo={setLogo}
          setHero={setHero}
          setBanner={setBanner}
        />

        <button
          type="submit"
          disabled={saving}
          className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {saving ? "Salvando..." : "Salvar alterações"}
        </button>
      </form>
    </div>
  );
}