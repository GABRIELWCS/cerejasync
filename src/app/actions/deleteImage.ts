"use server";

import { createClient } from "@/lib/supabase/server";

export async function deleteImage(imageUrl?: string | null) {
  if (!imageUrl) return;

  const supabase = await createClient();

  try {
    const marker = "/storage/v1/object/public/dealerships/";

    const index = imageUrl.indexOf(marker);

    if (index === -1) return;

    const path = imageUrl.substring(index + marker.length);

    const { error } = await supabase.storage
      .from("dealerships")
      .remove([path]);

    if (error) {
      console.error("Erro ao excluir imagem:", error);
    }
  } catch (err) {
    console.error(err);
  }
}