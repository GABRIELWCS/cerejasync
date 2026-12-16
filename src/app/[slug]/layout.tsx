import type { Metadata } from "next";

import { getSeoMetadata } from "@/lib/seo/getSeoMetadata";

type Props = {
  children: React.ReactNode;
  params: Promise<{
    slug: string;
  }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { slug } = await params;

  const dealership = await getSeoMetadata(slug);

  if (!dealership) {
    return {
      title: "Concessionária",
    };
  }

  const seo = dealership.dealership_settings?.[0];

  const canonicalUrl = `https://${dealership.slug}.cerejasync.com`;


  return {
    title: seo?.seo_title || dealership.name,

    description:
      seo?.seo_description ||
      "Sistema de gestão para concessionárias.",

    keywords: seo?.seo_keywords
      ? seo.seo_keywords.split(",").map((item: string) => item.trim())
      : [],

    authors: [
      {
        name: seo?.seo_author || "CerejaSync",
      },
    ],

    robots: seo?.seo_robots || "index,follow",

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: seo?.seo_title || dealership.name,

      description:
        seo?.seo_description ||
        "Sistema de gestão para concessionárias.",

      url: canonicalUrl,

      siteName: dealership.name,

      locale: "pt_BR",

      type: "website",

      images: seo?.seo_og_image
        ? [
            {
              url: seo.seo_og_image,
              width: 1200,
              height: 630,
            },
          ]
        : [],
    },

    twitter: {
      card: "summary_large_image",

      title: seo?.seo_title || dealership.name,

      description:
        seo?.seo_description ||
        "Sistema de gestão para concessionárias.",

      images: seo?.seo_og_image
        ? [seo.seo_og_image]
        : [],
    },
  };
}

export default async function DealershipLayout({
  children,
}: Props) {
  return children;
}