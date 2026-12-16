import { createClient } from "@/lib/supabase/server";

export async function getCurrentDealership() {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    return null;
  }

  const { data: dealership, error } = await supabase
    .from("dealerships")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (error) {
    console.error(error);
    return null;
  }

  return dealership;
}