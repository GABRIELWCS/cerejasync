"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";

import { updateOpportunityStatus } from "@/app/actions/opportunities";

type Props = {
  id: string;
  currentStatus: string;
};

export function UpdateStatus({
  id,
  currentStatus,
}: Props) {
  const [status, setStatus] = useState(currentStatus);
  const [isPending, startTransition] = useTransition();

  function handleChange(value: string) {
    const previousStatus = status;

    setStatus(value);

    startTransition(async () => {
      const loadingToast = toast.loading("Atualizando status...");

      try {
        await updateOpportunityStatus(id, value);

        toast.dismiss(loadingToast);

        toast.success("Status atualizado com sucesso!");
      } catch (error) {
        console.error(error);

        setStatus(previousStatus);

        toast.dismiss(loadingToast);

        toast.error("Erro ao atualizar o status.");
      }
    });
  }

  return (
    <select
      value={status}
      disabled={isPending}
      onChange={(e) => handleChange(e.target.value)}
      className="rounded-lg border border-gray-300 px-4 py-2 disabled:opacity-50"
    >
      <option>Novo</option>
      <option>Em análise</option>
      <option>Aprovado</option>
      <option>Recusado</option>
    </select>
  );
}