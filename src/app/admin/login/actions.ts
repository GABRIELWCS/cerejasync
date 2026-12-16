"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

type LoginState = {
  success: boolean;
  message: string;
} | null;

export async function login(
  prevState: LoginState,
  formData: FormData
): Promise<LoginState> {
  const email = formData.get("email")?.toString().trim();
  const password = formData.get("password")?.toString();

  if (!email || !password) {
    return {
      success: false,
      message: "Preencha e-mail e senha.",
    };
  }

  const supabase = await createClient();

  // Faz login
  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    return {
      success: false,
      message: error.message,
    };
  }

  // Obtém o usuário autenticado
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    await supabase.auth.signOut();

    return {
      success: false,
      message: "Usuário não encontrado.",
    };
  }

  // Busca a concessionária vinculada ao usuário
  const { data: dealership, error: dealershipError } = await supabase
    .from("dealerships")
    .select("*")
    .eq("user_id", user.id)
    .single();

  if (dealershipError || !dealership) {
    await supabase.auth.signOut();

    return {
      success: false,
      message: "Concessionária não encontrada.",
    };
  }

  redirect("/admin/dashboard");
}