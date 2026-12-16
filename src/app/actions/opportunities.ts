"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { getCurrentDealership } from "@/lib/currentDealership";

export async function updateOpportunityStatus(
  id: string,
  status: string
) {
  const supabase = await createClient();

  const dealership = await getCurrentDealership();

  if (!dealership) {
    return {
      success: false,
      message: "Concessionária não encontrada.",
    };
  }

  const { error } = await supabase
    .from("financing_requests")
    .update({
      status,
    })
    .eq("id", id)
    .eq("dealership_id", dealership.id);

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  revalidatePath("/admin/oportunidades");
  revalidatePath(`/admin/oportunidades/${id}`);

  return {
    success: true,
  };
}