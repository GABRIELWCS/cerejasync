"use client";

import { useRouter } from "next/navigation";
import { deleteVehicle } from "@/app/actions/deleteVehicle";

type DeleteCarButtonProps = {
  id: number;
};

export function DeleteCarButton({ id }: DeleteCarButtonProps) {
  const router = useRouter();

  async function handleDelete() {
    const confirmed = window.confirm(
      "Tem certeza que deseja excluir este veículo?"
    );

    if (!confirmed) return;

    try {
      await deleteVehicle(id);

      alert("Veículo excluído com sucesso!");
      router.refresh();
    } catch (error) {
      console.error(error);
      alert("Erro ao excluir veículo.");
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="
        inline-flex
        items-center
        justify-center
        whitespace-nowrap
        cursor-pointer
        rounded-lg
        border
        border-red-200
        bg-red-50
        px-3
        py-1.5
        text-xs
        font-medium
        text-red-700
        transition-all
        duration-200
        hover:-translate-y-0.5
        hover:border-red-300
        hover:bg-red-100
        active:translate-y-0
      "
    >
      Excluir
    </button>
  );
}