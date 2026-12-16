"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type State = {
  success?: boolean;
  error?: string;
};

export async function updateComponents(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        error: "Usuário não autenticado.",
      };
    }

    const { data: dealership, error } = await supabase
      .from("dealerships")
      .select("id, slug")
      .eq("user_id", user.id)
      .single();

    if (error || !dealership) {
      return {
        error: "Concessionária não encontrada.",
      };
    }

    const { error: settingsError } = await supabase
      .from("dealership_settings")
      .update({
        featured_title: formData.get("featured_title"),
        featured_description: formData.get("featured_description"),

        inventory_title: formData.get("inventory_title"),
        inventory_description: formData.get("inventory_description"),

        about_title: formData.get("about_title"),

        contact_title: formData.get("contact_title"),
        contact_description: formData.get("contact_description"),
      })
      .eq("dealership_id", dealership.id);

    if (settingsError) {
      console.error(settingsError);

      return {
        error: "Erro ao salvar as alterações.",
      };
    }

    revalidatePath(`/${dealership.slug}`);
    revalidatePath("/admin/configuracoes/componentes");

    return {
      success: true,
    };
  } catch (error) {
    console.error(error);

    return {
      error: "Erro inesperado ao salvar.",
    };
  }
}