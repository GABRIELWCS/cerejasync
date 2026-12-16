export type CarDTO = {
  brand: string;
  model: string;
  version: string;

  year: number;
  mileage: number;
  price: number;

  color: string;
  fuel: string;
  transmission: string;

  engine: string;
  doors: number;

  plate_final: string;

  image: string;

  description: string;

  featured: boolean;
  sold: boolean;

  dealership_id: number;
};