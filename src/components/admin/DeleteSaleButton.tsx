"use client";

import { useRouter } from "next/navigation";
import { toast } from "sonner";

import { deleteSale } from "@/app/admin/(painel)/vendas/actions";

type Props = {
  saleId: number;
  carId: number;
};

export function DeleteSaleButton({
  saleId,
  carId,
}: Props) {
  const router = useRouter();

  async function handleDelete() {
    const confirmDelete = window.confirm(
      "Tem certeza que deseja excluir esta venda? O veículo voltará para o estoque."
    );

    if (!confirmDelete) return;

    const loading = toast.loading("Excluindo venda...");

    try {
      const result = await deleteSale(saleId, carId);

      if (!result?.success) {
        throw new Error("Erro ao excluir venda.");
      }

      toast.dismiss(loading);

      toast.success("Venda excluída com sucesso!", {
        description: "O veículo voltou para o estoque.",
        duration: 4000,
      });

      router.refresh();
      router.push("/admin/vendas");
    } catch (error) {
      toast.dismiss(loading);

      console.error(error);

      toast.error("Erro ao excluir venda.", {
        description: "Tente novamente em instantes.",
      });
    }
  }

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white transition hover:bg-red-700"
    >
      Excluir venda
    </button>
  );
}