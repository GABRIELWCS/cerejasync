"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { deleteImage } from "@/app/actions/deleteImage";

export async function updateDealership(
  formData: FormData,
  images?: {
    logo?: string;
    hero?: string;
    banner?: string;
  }
) {
  const supabase = await createClient();

  // ================= USUÁRIO =================

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Usuário não autenticado.");
  }

  // ================= CONCESSIONÁRIA =================

  const { data: dealership, error: dealershipError } = await supabase
    .from("dealerships")
    .select(`
      id,
      slug,
      logo,
      hero_image
    `)
    .eq("user_id", user.id)
    .single();

  if (dealershipError || !dealership) {
    console.error(dealershipError);
    throw new Error("Concessionária não encontrada.");
  }

  // ================= IMAGENS ANTIGAS =================

  const oldLogo = dealership.logo;
  const oldHero = dealership.hero_image;

  // ================= UPDATE DEALERSHIP =================

  const dealershipUpdate = Object.fromEntries(
    Object.entries({
      name: formData.get("name"),
      phone: formData.get("phone"),
      instagram: formData.get("instagram"),
      address: formData.get("address"),
      about: formData.get("about"),
      opening_hours: formData.get("opening_hours"),

      ...(images?.logo && {
        logo: images.logo,
      }),

      ...(images?.hero && {
        hero_image: images.hero,
      }),
    }).filter(([, value]) => value !== null)
  );

  if (Object.keys(dealershipUpdate).length > 0) {
    const { error } = await supabase
      .from("dealerships")
      .update(dealershipUpdate)
      .eq("id", dealership.id);

    if (error) {
      console.error("Erro ao atualizar concessionária:", error);
      throw error;
    }
  }

  // ================= UPDATE SETTINGS =================

  const settingsUpdate = Object.fromEntries(
    Object.entries({
      // Cores
      primary_color: formData.get("primary_color"),
      secondary_color: formData.get("secondary_color"),

      // Hero
      hero_badge: formData.get("hero_badge"),
      hero_description: formData.get("hero_description"),

      hero_button_primary: formData.get("hero_button_primary"),
      hero_button_primary_link: formData.get("hero_button_primary_link"),

      hero_button_secondary: formData.get("hero_button_secondary"),
      hero_button_secondary_link: formData.get("hero_button_secondary_link"),

      // Banner
      ...(images?.banner && {
        banner_image: images.banner,
      }),

      banner_title: formData.get("banner_title"),
      banner_description: formData.get("banner_description"),
      banner_button_text: formData.get("banner_button_text"),
      banner_button_link: formData.get("banner_button_link"),

      // Seções
      featured_title: formData.get("featured_title"),
      featured_description: formData.get("featured_description"),

      inventory_title: formData.get("inventory_title"),
      inventory_description: formData.get("inventory_description"),

      about_title: formData.get("about_title"),

      contact_title: formData.get("contact_title"),
      contact_description: formData.get("contact_description"),

      // Navbar
      header_background: formData.get("header_background"),
      header_text_color: formData.get("header_text_color"),

      // Botões
      button_primary_color: formData.get("button_primary_color"),
      button_primary_text: formData.get("button_primary_text"),

      button_secondary_color: formData.get("button_secondary_color"),
      button_secondary_text: formData.get("button_secondary_text"),
      button_secondary_border: formData.get("button_secondary_border"),
    }).filter(([, value]) => value !== null)
  );

  if (Object.keys(settingsUpdate).length > 0) {
    const { error: settingsError } = await supabase
      .from("dealership_settings")
      .update(settingsUpdate)
      .eq("dealership_id", dealership.id);

    if (settingsError) {
      console.error(
        "Erro ao atualizar configurações:",
        settingsError
      );
      throw settingsError;
    }
  }

  // ================= REMOVE IMAGENS ANTIGAS =================

  if (
    images?.logo &&
    oldLogo &&
    oldLogo !== images.logo
  ) {
    await deleteImage(oldLogo);
  }

  if (
    images?.hero &&
    oldHero &&
    oldHero !== images.hero
  ) {
    await deleteImage(oldHero);
  }

  // ================= REVALIDAÇÃO =================

  revalidatePath("/");
  revalidatePath(`/${dealership.slug}`);
  revalidatePath("/admin/configuracoes");

  return {
    success: true,
  };
}