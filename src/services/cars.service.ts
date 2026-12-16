import {
  findFeaturedCars,
  findAllCars,
  findCarById,
} from "../lib/repositories/cars";

export async function getFeaturedCars() {
  return findFeaturedCars();
}

export async function getCars() {
  return findAllCars();
}

export async function getCarById(id: number) {
  return findCarById(id);
}