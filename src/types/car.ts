export interface Car {
  id: number;

  dealership_id: number;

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
  gallery: string[];

  description: string;

  featured: boolean;
  sold: boolean;

  created_at: string;
}