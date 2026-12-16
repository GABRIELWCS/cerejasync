"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { ImagePlus } from "lucide-react";

type ImageUploadProps = {
  label: string;
  currentImage?: string | null;
  height?: string;
  onSelect: (file: File | null) => void;
};

export function ImageUpload({
  label,
  currentImage,
  height = "h-56",
  onSelect,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);

  const image = preview || currentImage;

  useEffect(() => {
    return () => {
      if (preview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview]);

  return (
    <div className="space-y-3">
      <label className="block text-sm font-semibold">
        {label}
      </label>

      <label
        className={`relative flex ${height} cursor-pointer flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 transition hover:border-red-600 hover:bg-red-50`}
      >
        {image ? (
          <>
            <Image
              src={image}
              alt={label}
              fill
              className="object-contain p-4"
            />

            <div className="absolute inset-x-0 bottom-0 bg-black/60 py-2 text-center text-sm font-medium text-white">
              Clique para trocar a imagem
            </div>
          </>
        ) : (
          <>
            <ImagePlus
              size={42}
              className="mb-4 text-gray-400"
            />

            <p className="font-semibold text-gray-700">
              Clique para enviar
            </p>

            <p className="mt-1 text-sm text-gray-500">
              PNG, JPG ou WEBP
            </p>
          </>
        )}

        <input
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (!file) return;

            if (preview) {
              URL.revokeObjectURL(preview);
            }

            const url = URL.createObjectURL(file);

            setPreview(url);

            onSelect(file);
          }}
        />
      </label>
    </div>
  );
}