import { supabase } from "@/lib/supabase";
import { DealershipContent } from "../../components/DealershipContent";

type Props = {
  params: Promise<{
    slug: string;
  }>;
};

export default async function DealershipPage({ params }: Props) {
  const { slug } = await params;

  // ================= CONCESSIONÁRIA =================

  const { data: dealership, error: dealershipError } = await supabase
    .from("dealerships")
    .select("*")
    .eq("slug", slug)
    .single();

  if (dealershipError || !dealership) {
    return <h1>Concessionária não encontrada.</h1>;
  }

  // ================= CONFIGURAÇÕES =================

  const { data: settings } = await supabase
    .from("dealership_settings")
    .select("*")
    .eq("dealership_id", dealership.id)
    .single();

  const dealershipData = {
    ...dealership,
    dealership_settings: settings,
  };

  // ================= VEÍCULOS EM DESTAQUE =================

  const { data: featuredCars, error: featuredError } = await supabase
    .from("cars")
    .select("*")
    .eq("dealership_id", dealership.id)
    .eq("featured", true)
    .eq("sold", false)
    .order("created_at", { ascending: false });

  // ================= VEÍCULOS DA HOME =================

  const { data: inventoryCars, error: inventoryError } = await supabase
    .from("cars")
    .select("*")
    .eq("dealership_id", dealership.id)
    .eq("sold", false)
    .order("created_at", { ascending: false })
    .limit(6);

  if (featuredError) {
    console.error(featuredError);
  }

  if (inventoryError) {
    console.error(inventoryError);
  }

  return (
    <DealershipContent
      dealership={dealershipData}
      featuredCars={featuredCars ?? []}
      inventoryCars={inventoryCars ?? []}
    />
  );
}