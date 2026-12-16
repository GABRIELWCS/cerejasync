import { supabase } from "@/lib/supabase";

export async function uploadImage(
  file: File,
  dealershipSlug: string,
  folder: string
) {
  const extension = file.name.split(".").pop();

  const fileName = `${Date.now()}.${extension}`;

  const filePath = `${dealershipSlug}/${folder}/${fileName}`;

  const { error } = await supabase.storage
    .from("dealerships")
    .upload(filePath, file);

  if (error) {
    throw error;
  }

  const { data } = supabase.storage
    .from("dealerships")
    .getPublicUrl(filePath);

  return data.publicUrl;
}