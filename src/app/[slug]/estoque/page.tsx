import { supabase } from "@/lib/supabase";
import { EstoqueContent } from "../../../components/EstoqueContent";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function EstoquePage({ params }: Props) {
  const { slug } = await params;

  // Buscar concessionária
  const { data: dealership, error: dealershipError } = await supabase
    .from("dealerships")
    .select("*")
    .eq("slug", slug)
    .single();

  if (dealershipError || !dealership) {
    return <h1>Concessionária não encontrada.</h1>;
  }

  // Buscar todo o estoque
  const { data: inventoryCars, error: inventoryError } = await supabase
    .from("cars")
    .select("*")
    .eq("dealership_id", dealership.id)
    .eq("sold", false)
    .order("created_at", { ascending: false });

  if (inventoryError) {
    console.error(inventoryError);
  }

  return (
    <EstoqueContent
      dealership={dealership}
      inventoryCars={inventoryCars ?? []}
    />
  );
}