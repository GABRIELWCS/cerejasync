"use server";

import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export async function deleteSale(
  saleId: number,
  carId: number
) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error("Usuário não autenticado.");
  }

  const { data: dealership, error } = await supabase
    .from("dealerships")
    .select("id, slug")
    .eq("user_id", user.id)
    .single();

  if (error || !dealership) {
    throw new Error("Concessionária não encontrada.");
  }

  // Libera o veículo
  const { error: carError } = await supabase
    .from("cars")
    .update({
      sold: false,
    })
    .eq("id", carId);

  if (carError) {
    throw carError;
  }

  // Remove a venda
  const { error: saleError } = await supabase
    .from("sales")
    .delete()
    .eq("id", saleId);

  if (saleError) {
    throw saleError;
  }

  revalidatePath("/admin/vendas");
  revalidatePath(`/${dealership.slug}`);

  return {
    success: true,
  };
}