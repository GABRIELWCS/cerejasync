import { redirect } from "next/navigation";
import { SettingsForm } from "@/components/admin/SettingsForm";
import { createClient } from "@/lib/supabase/server";

export default async function ConfiguracoesPage() {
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

  let { data: settings } = await supabase
    .from("dealership_settings")
    .select("*")
    .eq("dealership_id", dealership.id)
    .single();

  if (!settings) {
    await supabase.from("dealership_settings").insert({
      dealership_id: dealership.id,
    });

    const { data: newSettings } = await supabase
      .from("dealership_settings")
      .select("*")
      .eq("dealership_id", dealership.id)
      .single();

    settings = newSettings;
  }

  return (
    <SettingsForm
      dealership={{
        ...dealership,
        email: user.email ?? "",
      }}
      settings={settings}
    />
  );
}