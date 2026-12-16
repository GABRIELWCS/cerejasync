import { createClient } from "@/lib/supabase/server";
import { CarImage } from "@/types/car-image";

export async function findImagesByCar(
  carId: number
): Promise<CarImage[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("car_images")
    .select("*")
    .eq("car_id", carId)
    .order("position");

  if (error) {
    throw error;
  }

  return (data ?? []) as CarImage[];
}

export async function createCarImage(data: {
  car_id: number;
  image: string;
  position: number;
}) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("car_images")
    .insert(data);

  if (error) {
    throw error;
  }
}

export async function deleteCarImage(
  id: number
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("car_images")
    .delete()
    .eq("id", id);

  if (error) {
    throw error;
  }
}

export async function deleteImagesByCar(
  carId: number
) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("car_images")
    .delete()
    .eq("car_id", carId);

  if (error) {
    throw error;
  }
}