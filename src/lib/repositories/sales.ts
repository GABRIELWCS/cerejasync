import { createClient } from "@/lib/supabase/server";

import { Sale } from "@/types/sale";

export async function createSale(
  data: Omit<Sale, "id" | "created_at">
): Promise<Sale> {
  const supabase = await createClient();

  const { data: sale, error } = await supabase
    .from("sales")
    .insert(data)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return sale as Sale;
}

export async function updateSale(
  id: string,
  data: Partial<Omit<Sale, "id" | "created_at">>
): Promise<Sale> {
  const supabase = await createClient();

  const { data: sale, error } = await supabase
    .from("sales")
    .update(data)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    throw error;
  }

  return sale as Sale;
}

export async function findSaleByCar(
  carId: number
): Promise<Sale | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("sales")
    .select("*")
    .eq("car_id", carId)
    .maybeSingle();

  if (error) {
    throw error;
  }

  return data as Sale | null;
}