import { createClient } from "@/lib/supabase/server";

export async function getDealershipSettings(slug: string) {
  const supabase = await createClient();

  const { data: dealership, error: dealershipError } = await supabase
    .from("dealerships")
    .select("id")
    .eq("slug", slug)
    .single();

  if (dealershipError || !dealership) {
    return null;
  }

  const { data: settings } = await supabase
    .from("dealership_settings")
    .select("*")
    .eq("dealership_id", dealership.id)
    .single();

  return settings;
}