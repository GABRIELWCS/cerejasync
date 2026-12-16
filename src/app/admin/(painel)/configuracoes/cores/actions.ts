"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type State = {
  success?: boolean;
  error?: string;
};

export async function updateColors(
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

    const { data: dealership } = await supabase
      .from("dealerships")
      .select("id, slug")
      .eq("user_id", user.id)
      .single();

    if (!dealership) {
      return {
        error: "Concessionária não encontrada.",
      };
    }

    const { error } = await supabase
      .from("dealership_settings")
      .update({
        primary_color: formData.get("primary_color"),
        secondary_color: formData.get("secondary_color"),

        text_color: formData.get("text_color"),

        header_background: formData.get("header_background"),
        header_text_color: formData.get("header_text_color"),

        button_primary_color: formData.get("button_primary_color"),
        button_primary_text: formData.get("button_primary_text"),

        button_secondary_color: formData.get("button_secondary_color"),
        button_secondary_text: formData.get("button_secondary_text"),
        button_secondary_border: formData.get("button_secondary_border"),
      })
      .eq("dealership_id", dealership.id);

    if (error) {
      console.error(error);

      return {
        error: "Erro ao salvar as alterações.",
      };
    }

    revalidatePath("/admin/configuracoes/cores");
    revalidatePath(`/${dealership.slug}`);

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