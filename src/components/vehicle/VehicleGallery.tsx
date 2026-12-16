"use client";

import Image from "next/image";
import { useState } from "react";

interface VehicleGalleryProps {
  images: string[];
  alt: string;
}

export function VehicleGallery({
  images,
  alt,
}: VehicleGalleryProps) {
  const [selectedImage, setSelectedImage] = useState("");

  const currentImage =
    images.includes(selectedImage) && selectedImage
      ? selectedImage
      : images[0] ?? "";

  if (images.length === 0) {
    return (
      <div className="flex h-[590px] items-center justify-center rounded-3xl border bg-gray-100 text-gray-500">
        Nenhuma imagem disponível
      </div>
    );
  }

  return (
    <div className="space-y-5">
      {/* Foto principal */}
      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-xl">
        <Image
          src={currentImage}
          alt={alt}
          width={1200}
          height={800}
          className="h-[590px] w-full object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>

      {/* Miniaturas */}
      <div className="flex gap-3 overflow-x-auto pb-2">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setSelectedImage(image)}
            className={`relative h-24 w-32 overflow-hidden rounded-xl transition-all duration-300 ${
              currentImage === image
                ? "ring-4 ring-red-600"
                : "hover:scale-105"
            }`}
          >
            <Image
              src={image}
              alt={`${alt} ${index + 1}`}
              width={128}
              height={96}
              className="h-full w-full object-cover"
            />

            {currentImage !== image && (
              <div className="absolute inset-0 bg-black/20 transition hover:bg-black/10" />
            )}
          </button>
        ))}
      </div>
    </div>
  );
}