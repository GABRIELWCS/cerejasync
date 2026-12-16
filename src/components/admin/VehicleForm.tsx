"use client";

import Image from "next/image";
import { toast } from "sonner";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { saveVehicle } from "@/app/actions/saveVehicle";

import { VehicleFormData } from "@/types/vehicle-form";
import { SaleFormData } from "@/types/sale-form";
import { Car } from "@/types/car";

import { SaleForm } from "./SaleForm";
import GalleryUpload from "./GalleryUpload";

type VehicleFormProps = {
  initialData?: Car;
  initialSale?: Partial<SaleFormData>;
  initialGallery?: {
    id: number;
    image: string;
    position: number;
  }[];
};

export function VehicleForm({
  initialData,
  initialSale,
  initialGallery,
}: VehicleFormProps) {
  const [loading, setLoading] = useState(false);

  // Foto principal
  const [image, setImage] = useState<File | null>(null);
  const [removeMainImage, setRemoveMainImage] =
    useState(false);

  // Galeria
  const [gallery, setGallery] = useState<File[]>([]);
  const [removedGalleryIds, setRemovedGalleryIds] = useState<number[]>([]);

  const [existingGallery, setExistingGallery] =
    useState<
      {
        id: number;
        image: string;
        position: number;
      }[]
    >(initialGallery ?? []);

    const router = useRouter();

    const previewImage = useMemo(() => {
      if (removeMainImage) {
        return "";
      }

      if (image) {
        return URL.createObjectURL(image);
      }

      return initialData?.image ?? "";
    }, [image, removeMainImage, initialData?.image]);

    useEffect(() => {
      if (!image) return;

      return () => {
        URL.revokeObjectURL(previewImage);
      };
    }, [image, previewImage]);

  // Dados do veículo
  const [form, setForm] =
    useState<VehicleFormData>({
      brand: initialData?.brand ?? "",
      model: initialData?.model ?? "",
      version: initialData?.version ?? "",

      year: initialData?.year?.toString() ?? "",
      mileage:
        initialData?.mileage?.toString() ?? "",
      price: initialData?.price?.toString() ?? "",

      color: initialData?.color ?? "",

      fuel: initialData?.fuel ?? "Gasolina",

      transmission:
        initialData?.transmission ?? "Manual",

      engine: initialData?.engine ?? "",

      doors:
        initialData?.doors?.toString() ?? "",

      plate_final:
        initialData?.plate_final ?? "",

      description:
        initialData?.description ?? "",

      featured:
        initialData?.featured ?? false,

      sold:
        initialData?.sold ?? false,
    });

  // Dados da venda
  const [sale, setSale] =
    useState<SaleFormData>({
      sale_price:
        initialSale?.sale_price?.toString() ?? "",

      down_payment:
        initialSale?.down_payment?.toString() ??
        "",

      payment_method:
        initialSale?.payment_method ?? "À vista",

      financed:
        initialSale?.financed ?? false,

      financed_amount:
        initialSale?.financed_amount?.toString() ??
        "",

      installments:
        initialSale?.installments?.toString() ??
        "",

      installment_value:
        initialSale?.installment_value?.toString() ??
        "",

      bank: initialSale?.bank ?? "",

      customer_name:
        initialSale?.customer_name ?? "",

      customer_phone:
        initialSale?.customer_phone ?? "",

      customer_email:
        initialSale?.customer_email ?? "",

      customer_document:
        initialSale?.customer_document ?? "",

      notes: initialSale?.notes ?? "",

      status:
        initialSale?.status ?? "Concluída",
    });

  function handleChange(
    e: React.ChangeEvent<
      | HTMLInputElement
      | HTMLTextAreaElement
      | HTMLSelectElement
    >
  ) {
    const { name, value, type } = e.target;

    setForm((old) => ({
      ...old,
      [name]:
        type === "checkbox"
          ? (e.target as HTMLInputElement)
              .checked
          : value,
    }));
  }

        async function handleSubmit(
          e: React.FormEvent
        ) {
          e.preventDefault();

          let loadingToast: string | number | undefined;

          try {
            setLoading(true);

            loadingToast = toast.loading("Salvando veículo...", {
              description: initialData
                ? "Atualizando informações do veículo."
                : "Cadastrando novo veículo.",
            });

            await saveVehicle({
              form,
              sale,
              image,
              gallery,
              id: initialData?.id,
              currentImage: removeMainImage ? "" : initialData?.image,
              removedGalleryIds,
            });

            if (loadingToast) {
              toast.dismiss(loadingToast);
            }

            toast.success(
              initialData
                ? "Veículo atualizado com sucesso!"
                : "Veículo cadastrado com sucesso!",
              {
                description: initialData
                  ? "As alterações já estão disponíveis."
                  : "O veículo foi cadastrado com sucesso.",
                duration: 4000,
              }
            );

            router.refresh();

            // limpa os IDs já removidos
            setRemovedGalleryIds([]);
            setGallery([]);

            setImage(null);
            setRemoveMainImage(false);

            // Limpa somente quando for cadastro
            if (!initialData) {
              setForm({
                brand: "",
                model: "",
                version: "",
                year: "",
                mileage: "",
                price: "",
                color: "",
                fuel: "Gasolina",
                transmission: "Manual",
                engine: "",
                doors: "",
                plate_final: "",
                description: "",
                featured: false,
                sold: false,
              });

              setSale({
                sale_price: "",
                down_payment: "",
                payment_method: "À vista",
                financed: false,
                financed_amount: "",
                installments: "",
                installment_value: "",
                bank: "",
                customer_name: "",
                customer_phone: "",
                customer_email: "",
                customer_document: "",
                notes: "",
                status: "Concluída",
              });

              setImage(null);
              setGallery([]);
              setExistingGallery([]);
              setRemoveMainImage(false);
            }
          } catch (error) {
            console.error(error);

            if (loadingToast) {
              toast.dismiss(loadingToast);
            }

            toast.error("Erro ao salvar veículo.", {
              description: "Verifique os dados e tente novamente.",
            });
          } finally {
            setLoading(false);
          }
        }

 return (
        <form
          onSubmit={handleSubmit}
          onKeyDown={(e) => {
            const target = e.target as HTMLElement;

            if (
              e.key === "Enter" &&
              target.tagName !== "TEXTAREA" &&
              target.tagName !== "BUTTON"
            ) {
              e.preventDefault();
            }
          }}
          className="rounded-xl bg-white p-8 shadow space-y-6"
        >
    <div className="grid grid-cols-3 gap-6">
      <div>
        <label className="mb-2 block font-medium">
          Marca
        </label>

        <input
          name="brand"
          value={form.brand}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
          placeholder="Ex: Honda"
          required
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Modelo
        </label>

        <input
          name="model"
          value={form.model}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
          placeholder="Ex: Civic Touring"
          required
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Versão
        </label>

        <input
          name="version"
          value={form.version}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
          placeholder="Ex: XEi 2.0 Flex"
        />
      </div>
    </div>

    <div>
      <label className="mb-2 block font-medium">
        Motor
      </label>

      <input
        name="engine"
        value={form.engine}
        onChange={handleChange}
        className="w-full rounded-lg border p-3"
        placeholder="Ex: 2.0 Flex 177cv"
      />
    </div>

    <div>
      <label className="mb-2 block font-medium">
        Portas
      </label>

      <input
        type="number"
        name="doors"
        value={form.doors}
        onChange={handleChange}
        className="w-full rounded-lg border p-3"
        placeholder="Ex: 4"
        min={2}
        max={5}
      />
    </div>

    <div className="grid grid-cols-3 gap-6">
      <div>
        <label className="mb-2 block font-medium">
          Ano
        </label>

        <input
          type="number"
          name="year"
          value={form.year}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
          required
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Quilometragem
        </label>

        <input
          type="number"
          name="mileage"
          value={form.mileage}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
          required
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Preço
        </label>

        <input
          type="number"
          name="price"
          value={form.price}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
          required
        />
      </div>
    </div>

    <div className="grid grid-cols-3 gap-6">
      <div>
        <label className="mb-2 block font-medium">
          Cor
        </label>

        <input
          name="color"
          value={form.color}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        />
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Combustível
        </label>

        <select
          name="fuel"
          value={form.fuel}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        >
          <option>Gasolina</option>
          <option>Flex</option>
          <option>Diesel</option>
          <option>Elétrico</option>
          <option>Híbrido</option>
        </select>
      </div>

      <div>
        <label className="mb-2 block font-medium">
          Câmbio
        </label>

        <select
          name="transmission"
          value={form.transmission}
          onChange={handleChange}
          className="w-full rounded-lg border p-3"
        >
          <option>Manual</option>
          <option>Automático</option>
          <option>CVT</option>
        </select>
      </div>
    </div>

    <div>
      <label className="mb-2 block font-medium">
        Final da placa
      </label>

      <input
        name="plate_final"
        value={form.plate_final}
        onChange={handleChange}
        className="w-full rounded-lg border p-3"
        placeholder="Ex: 1234"
        maxLength={4}
      />
    </div>

    {/* FOTO PRINCIPAL */}

    <div>
      <label className="mb-2 block font-medium">
        Foto principal
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files?.[0] ?? null;

          setImage(file);
          setRemoveMainImage(false);

          // limpa o nome do arquivo
          e.currentTarget.value = "";
        }}
        className="w-full rounded-lg border p-3"
      />
    </div>

{/* PREVIEW DA FOTO PRINCIPAL */}

{previewImage && (
  <div className="mt-3">
    <p className="mb-2 text-sm text-gray-500">
      Preview da foto principal
    </p>

<div className="relative inline-block overflow-visible">
  <Image
    src={previewImage}
    alt="Foto principal"
    width={256}
    height={160}
    className="h-40 w-64 rounded-lg border object-cover"
    unoptimized
  />

  <button
    type="button"
    onClick={() => {
      setImage(null);
      setRemoveMainImage(true);
    }}
    className="absolute -right-2 -top-2 z-50 flex h-7 w-7 items-center justify-center rounded-full bg-red-600 text-white shadow-lg hover:bg-red-700"
  >
    ✕
  </button>
</div>
  </div>
)}

{/* GALERIA */}

<div>
  <GalleryUpload
    files={gallery}
    setFiles={setGallery}
    existingImages={existingGallery}
    onRemoveExisting={(id) => {
      setExistingGallery((old) =>
        old.filter((img) => img.id !== id)
      );

      setRemovedGalleryIds((old) => [...old, id]);
    }}
  />

  <p className="mt-2 text-sm text-gray-500">
    Essas imagens aparecerão na galeria do veículo.
  </p>
</div>

{/* DESCRIÇÃO */}

<div>
  <label className="mb-2 block font-medium">
    Descrição
  </label>

  <textarea
    rows={6}
    name="description"
    value={form.description}
    onChange={handleChange}
    className="w-full rounded-lg border p-3"
  />
</div>

{/* OPÇÕES */}

<div className="flex gap-8">
  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      name="featured"
      checked={form.featured}
      onChange={handleChange}
    />
    Destaque
  </label>

  <label className="flex items-center gap-2">
    <input
      type="checkbox"
      name="sold"
      checked={form.sold}
      onChange={handleChange}
    />
    Vendido
  </label>
</div>

{/* VENDA */}

{form.sold && (
  <SaleForm
    sale={sale}
    setSale={setSale}
  />
)}

{/* BOTÃO */}

<button
  type="submit"
  disabled={loading}
  className="rounded-lg bg-red-600 px-8 py-3 font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
>
  {loading
    ? "Salvando..."
    : initialData
    ? "Atualizar veículo"
    : "Cadastrar veículo"}
</button>
</form>
);
}