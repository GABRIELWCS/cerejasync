import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

async function getOrCreateSettings(
  supabase: Awaited<ReturnType<typeof createClient>>,
  dealershipId: string
) {
  const { data: settings } = await supabase
    .from("dealership_settings")
    .select("*")
    .eq("dealership_id", dealershipId)
    .single();

  if (settings) {
    return settings;
  }

  await supabase.from("dealership_settings").insert({
    dealership_id: dealershipId,
  });

  const { data: newSettings } = await supabase
    .from("dealership_settings")
    .select("*")
    .eq("dealership_id", dealershipId)
    .single();

  return newSettings;
}

export async function getSettingsData() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: dealership, error } = await supabase
    .from("dealerships")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (error || !dealership) {
    redirect("/admin/login");
  }

  const settings = await getOrCreateSettings(
    supabase,
    dealership.id
  );

  return {
    supabase,
    user,
    dealership,
    settings,
  };
}