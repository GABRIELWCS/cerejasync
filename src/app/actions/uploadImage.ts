"use server";

import { createClient } from "@/lib/supabase/server";
import { getCurrentDealership } from "@/lib/currentDealership";

export async function uploadImage(
  file: File,
  folder: string
) {
  const dealership = await getCurrentDealership();

  if (!dealership) {
    throw new Error("Concessionária não encontrada.");
  }

  const supabase = await createClient();

  const extension = file.name.split(".").pop();

  const fileName = `${Date.now()}.${extension}`;

  const path = `${dealership.slug}/${folder}/${fileName}`;

  console.log("UPLOAD PATH:", path);

  const { error } = await supabase.storage
    .from("dealerships")
    .upload(path, file, {
      upsert: true,
    });

  if (error) {
    throw error;
  }

  const {
    data: { publicUrl },
  } = supabase.storage
    .from("dealerships")
    .getPublicUrl(path);

  return publicUrl;
}