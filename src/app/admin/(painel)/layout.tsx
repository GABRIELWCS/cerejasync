import { Sidebar } from "@/components/admin/Sidebar";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();

  // usuário autenticado
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // concessionária do usuário
  const { data: dealership, error } = await supabase
    .from("dealerships")
    .select("id")
    .eq("user_id", user.id)
    .single();

  if (error || !dealership) {
    console.error(error);
    redirect("/admin/login");
  }

  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="ml-64 flex-1 p-8">
        {children}
      </main>
    </div>
  );
}