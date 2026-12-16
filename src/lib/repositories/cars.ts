import { createClient } from "@/lib/supabase/server";

import { Car } from "@/types/car";
import { CarDTO } from "@/types/car-dto";

export async function findFeaturedCars(): Promise<Car[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cars")
    .select("*")
    .eq("featured", true)
    .eq("sold", false)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []) as Car[];
}

export async function findAllCars(): Promise<Car[]> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cars")
    .select("*")
    .eq("sold", false)
    .order("created_at", { ascending: false });

  if (error) throw error;

  return (data ?? []) as Car[];
}

export async function findCarById(id: number): Promise<Car | null> {
  const supabase = await createClient();

  const { data, error } = await supabase
    .from("cars")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return null;

  return data as Car;
}

export async function createCar(data: CarDTO): Promise<Car> {
  const supabase = await createClient();

  const { data: car, error } = await supabase
    .from("cars")
    .insert(data)
    .select()
    .single();

  if (error) throw error;

  return car as Car;
}

export async function updateCar(
  id: number,
  data: Partial<CarDTO>
): Promise<Car> {
  const supabase = await createClient();

  const { data: car, error } = await supabase
    .from("cars")
    .update(data)
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;

  return car as Car;
}

export async function deleteCar(id: number): Promise<void> {
  const supabase = await createClient();

  // Busca o carro
  const { data: car } = await supabase
    .from("cars")
    .select("image")
    .eq("id", id)
    .single();

  // Busca imagens da galeria
  const { data: gallery } = await supabase
    .from("car_images")
    .select("image")
    .eq("car_id", id);

  const files: string[] = [];

  // Foto principal
  if (car?.image) {
    files.push(
      decodeURIComponent(
        car.image.split("/object/public/dealerships/")[1]
      )
    );
  }

  // Galeria
  gallery?.forEach((img) => {
    if (img.image) {
      files.push(
        decodeURIComponent(
          img.image.split("/object/public/dealerships/")[1]
        )
      );
    }
  });

  // Remove arquivos do Storage
  if (files.length) {
    await supabase.storage
      .from("dealerships")
      .remove(files);
  }

  // Remove galeria
  await supabase
    .from("car_images")
    .delete()
    .eq("car_id", id);

  // Remove veículo
  const { error } = await supabase
    .from("cars")
    .delete()
    .eq("id", id);

  if (error) throw error;
}