import { supabase } from "./supabase";

export async function uploadImage(
  file: File,
  path: string
) {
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