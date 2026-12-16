import { createClient } from "@/lib/supabase/server";

export async function getSeoMetadata(slug: string) {
  const supabase = await createClient();

  const { data: dealership } = await supabase
    .from("dealerships")
    .select(`
      name,
      slug,
      logo,
      dealership_settings (
        seo_title,
        seo_description,
        seo_keywords,
        seo_canonical,
        seo_robots,
        seo_author,
        seo_city,
        seo_favicon,
        seo_og_image
      )
    `)
    .eq("slug", slug)
    .single();

  if (!dealership) {
    return null;
  }

  return dealership;
}