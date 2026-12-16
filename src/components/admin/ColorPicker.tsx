"use client";

type Props = {
  label: string;
  description?: string;
  name: string;
  defaultValue?: string;
};

export function ColorPicker({
  label,
  description,
  name,
  defaultValue = "#dc2626",
}: Props) {
  return (
    <div className="rounded-lg border border-dashed border-gray-300 p-5">
      <label className="block font-medium">{label}</label>

      {description && (
        <p className="mt-2 text-sm text-gray-500">{description}</p>
      )}

      <div className="mt-5 flex items-center gap-4">
        <input
          type="color"
          name={name}
          defaultValue={defaultValue}
          className="h-12 w-16 cursor-pointer rounded border border-gray-300 bg-white"
        />

        <input
          type="text"
          defaultValue={defaultValue}
          className="flex-1 rounded-lg border border-gray-300 p-3 font-mono"
          readOnly
        />
      </div>
    </div>
  );
}