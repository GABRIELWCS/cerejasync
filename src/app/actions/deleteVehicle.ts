"use server";

import { revalidatePath } from "next/cache";
import { deleteCar } from "@/lib/repositories/cars";

export async function deleteVehicle(id: number) {
  await deleteCar(id);

  revalidatePath("/");
  revalidatePath("/estoque");
  revalidatePath("/admin/estoque");
  revalidatePath("/admin/dashboard");
}