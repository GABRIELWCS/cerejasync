import { findSaleByCar } from "@/lib/repositories/sales";

export async function getCurrentSale(carId: number) {
  return await findSaleByCar(carId);
}