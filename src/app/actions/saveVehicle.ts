"use server";

import { revalidatePath } from "next/cache";
import { uploadImage } from "./uploadImage";

import {
  createCar,
  updateCar,
} from "@/lib/repositories/cars";

import {
  createSale,
  updateSale,
  findSaleByCar,
} from "@/lib/repositories/sales";

import {
  createCarImage,
  deleteCarImage,
  findImagesByCar,
} from "@/lib/repositories/car-images";

import { createClient } from "@/lib/supabase/server";
import { getCurrentDealership } from "@/lib/currentDealership";

import { VehicleFormData } from "@/types/vehicle-form";
import { SaleFormData } from "@/types/sale-form";

type SaveVehicleParams = {
  form: VehicleFormData;
  sale?: SaleFormData;

  image?: File | null;
  gallery?: File[];

  removedGalleryIds?: number[];

  id?: number;

  currentImage?: string;
};

export async function saveVehicle({
  form,
  sale,
  image,
  gallery = [],
  removedGalleryIds = [],
  id,
  currentImage,
}: SaveVehicleParams) {
  try {
    const dealership = await getCurrentDealership();

    if (!dealership) {
      throw new Error("Concessionária não encontrada.");
    }

    const supabase = await createClient();

    // =====================================================
    // FOTO PRINCIPAL
    // =====================================================

    let imageUrl = currentImage ?? "";

    if (image) {
      imageUrl = await uploadImage(image, "cars");
    }

    if (currentImage === "" && !image) {
      imageUrl = "";
    }

    // =====================================================
    // VEÍCULO
    // =====================================================

    const vehicleData = {
      dealership_id: dealership.id,

      brand: form.brand,
      model: form.model,
      version: form.version,

      year: Number(form.year),
      mileage: Number(form.mileage),
      price: Number(form.price),

      color: form.color,
      fuel: form.fuel,
      transmission: form.transmission,

      engine: form.engine,
      doors: Number(form.doors),

      plate_final: form.plate_final,

      image: imageUrl,

      description: form.description,

      featured: form.featured,
      sold: form.sold,
    };

    const vehicle = id
      ? await updateCar(id, vehicleData)
      : await createCar(vehicleData);

    // =====================================================
    // REMOVER IMAGENS DA GALERIA
    // =====================================================

    if (removedGalleryIds.length > 0) {
      const images = await findImagesByCar(vehicle.id);

      for (const imageId of removedGalleryIds) {
        const imageToDelete = images.find(
          (img) => img.id === imageId
        );

        if (!imageToDelete) continue;

        const marker = "/storage/v1/object/public/dealerships/";

        const index = imageToDelete.image.indexOf(marker);

        if (index !== -1) {
          const storagePath = imageToDelete.image.substring(
            index + marker.length
          );

          await supabase.storage
            .from("dealerships")
            .remove([storagePath]);
        }

        await deleteCarImage(imageId);
      }
    }

    // =====================================================
    // NOVAS IMAGENS
    // =====================================================

    if (gallery.length > 0) {
      const currentImages =
        await findImagesByCar(vehicle.id);

      let position = currentImages.length;

      for (const file of gallery) {
        const url = await uploadImage(file, "cars");

        await createCarImage({
          car_id: vehicle.id,
          image: url,
          position: position++,
        });
      }
    }

    // =====================================================
    // VENDA
    // =====================================================

    if (form.sold && sale) {
      const existingSale = await findSaleByCar(vehicle.id);

      const saleData = {
        car_id: vehicle.id,
        dealership_id: dealership.id,

        sold_at: new Date().toISOString(),

        sale_price: Number(sale.sale_price || 0),
        down_payment: Number(sale.down_payment || 0),

        financed: sale.payment_method === "Financiado",
        financed_amount: Number(sale.financed_amount || 0),

        installments: Number(sale.installments || 0),
        installment_value: Number(sale.installment_value || 0),

        payment_method: sale.payment_method,
        bank: sale.bank,

        customer_name: sale.customer_name,
        customer_phone: sale.customer_phone,
        customer_email: sale.customer_email,
        customer_document: sale.customer_document,

        notes: sale.notes,

        status: sale.status || "Concluída",
      };

      if (existingSale) {
        await updateSale(existingSale.id, saleData);
      } else {
        await createSale(saleData);
      }
    }

    revalidatePath("/");
    revalidatePath("/admin/dashboard");
    revalidatePath("/admin/estoque");

    return vehicle;
  } catch (error) {
    console.error("ERRO AO SALVAR:", error);
    throw new Error("Erro ao salvar veículo.");
  }
}