"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

type State = {
  success?: boolean;
  error?: string;
};

export async function updateSeo(
  prevState: State,
  formData: FormData
): Promise<State> {
  try {
    const supabase = await createClient();

    // ================= USUÁRIO =================

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return {
        error: "Usuário não autenticado.",
      };
    }

    // ================= CONCESSIONÁRIA =================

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

    // ================= UPDATE SEO =================

    const { error: seoError } = await supabase
      .from("dealership_settings")
      .update({
        seo_title: formData.get("seo_title"),
        seo_description: formData.get("seo_description"),
        seo_keywords: formData.get("seo_keywords"),
        seo_author: formData.get("seo_author"),
        seo_city: formData.get("seo_city"),
        seo_robots: formData.get("seo_robots"),
      })
      .eq("dealership_id", dealership.id);

    if (seoError) {
      console.error(seoError);

      return {
        error: "Erro ao salvar as alterações.",
      };
    }

    // ================= REVALIDAÇÃO =================

    revalidatePath(`/${dealership.slug}`);
    revalidatePath("/admin/configuracoes/seo");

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