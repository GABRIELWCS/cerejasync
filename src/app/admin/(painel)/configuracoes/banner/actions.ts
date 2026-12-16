"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type State = {
  success?: boolean;
  error?: string;
};

export async function updateBanner(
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

    // Atualiza apenas os campos do Banner
    const { error: updateError } = await supabase
      .from("dealership_settings")
      .update({
        banner_title: formData.get("banner_title"),
        banner_description: formData.get("banner_description"),
        banner_button_text: formData.get("banner_button_text"),
        banner_button_link: formData.get("banner_button_link"),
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
    revalidatePath("/admin/configuracoes/banner");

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