"use server";

import { createClient } from "@/lib/supabase/server";

type FinancingData = {
  dealership_id: string;
  car_id: number;
  name: string;
  phone: string;
  cpf: string;
  down_payment: number | null;
  installments: number;
  income: number | null;
};

// Cria uma nova solicitação de financiamento
export async function createFinancingRequest(data: FinancingData) {
  const supabase = await createClient();

  const { error } = await supabase
    .from("financing_requests")
    .insert({
      dealership_id: data.dealership_id,
      car_id: data.car_id,
      name: data.name,
      phone: data.phone,
      cpf: data.cpf,
      down_payment: data.down_payment,
      installments: data.installments,
      income: data.income,
      status: "Novo",
    });

  if (error) {
    console.error("Supabase Error:", error);

    return {
      success: false,
      message: error.message,
      error,
    };
  }

  return {
    success: true,
    message: "Solicitação enviada com sucesso!",
  };
}