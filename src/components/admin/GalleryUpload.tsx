"use client";

import Image from "next/image";

type ExistingImage = {
  id: number;
  image: string;
  position: number;
};

type GalleryUploadProps = {
  files: File[];
  setFiles: React.Dispatch<React.SetStateAction<File[]>>;

  existingImages?: ExistingImage[];

  onRemoveExisting?: (id: number) => void;
};

export default function GalleryUpload({
  files,
  setFiles,
  existingImages = [],
  onRemoveExisting,
}: GalleryUploadProps) {
  function handleChange(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    if (!e.target.files) return;

    const selected = Array.from(e.target.files);

    setFiles((old) => [...old, ...selected]);

    e.target.value = "";
  }

  function removeFile(index: number) {
    setFiles((old) => old.filter((_, i) => i !== index));
  }

  return (
    <div className="space-y-5">
      <label className="block font-medium">
        Mais fotos
      </label>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleChange}
        className="w-full rounded-lg border p-3"
      />

      <p className="text-sm text-gray-500">
        Você pode selecionar várias imagens.
      </p>

      {(existingImages.length > 0 || files.length > 0) && (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">

          {/* Imagens existentes */}

          {existingImages.map((image) => (
            <div
              key={image.id}
              className="relative overflow-visible"
            >
              <Image
                src={image.image}
                alt=""
                width={300}
                height={300}
                className="h-32 w-full rounded-lg border object-cover"
              />

              <button
                type="button"
                onClick={() => {
                  if (onRemoveExisting) {
                    onRemoveExisting(image.id);
                  }
                }}
                className="absolute -right-2 -top-2 z-50 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition hover:bg-red-700"
              >
                ✕
              </button>
            </div>
          ))}

          {/* Novas imagens */}

          {files.map((file, index) => (
            <div
              key={index}
              className="relative overflow-visible"
            >
              <Image
                src={URL.createObjectURL(file)}
                alt=""
                width={300}
                height={300}
                className="h-32 w-full rounded-lg border object-cover"
              />

              <button
                type="button"
                onClick={() => removeFile(index)}
                className="absolute -right-2 -top-2 z-50 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full bg-red-600 text-white shadow-lg transition hover:bg-red-700"
              >
                ✕
              </button>

              <div className="absolute bottom-2 left-2 rounded bg-green-600 px-2 py-1 text-xs text-white">
                Nova
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}