"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type State = {
  success?: boolean;
  error?: string;
};

export async function updateHero(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const supabase = await createClient();

    // Usuário autenticado
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        error: "Usuário não autenticado.",
      };
    }

    // Concessionária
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

    // Atualiza apenas os campos do Hero
    const { error: updateError } = await supabase
      .from("dealership_settings")
      .update({
        hero_badge: formData.get("hero_badge"),
        hero_description: formData.get("hero_description"),

        hero_button_primary: formData.get("hero_button_primary"),
        hero_button_primary_link: formData.get("hero_button_primary_link"),

        hero_button_secondary: formData.get("hero_button_secondary"),
        hero_button_secondary_link: formData.get("hero_button_secondary_link"),
      })
      .eq("dealership_id", dealership.id);

    if (updateError) {
      console.error(updateError);

      return {
        error: "Erro ao salvar as alterações.",
      };
    }

    revalidatePath("/");
    revalidatePath(`/${dealership.slug}`);
    revalidatePath("/admin/configuracoes/hero");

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