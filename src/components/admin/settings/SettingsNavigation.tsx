"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    href: "/admin/configuracoes",
    label: "Geral",
  },
  {
    href: "/admin/configuracoes/hero",
    label: "Hero",
  },
  {
    href: "/admin/configuracoes/banner",
    label: "Banner",
  },
  {
    href: "/admin/configuracoes/componentes",
    label: "Componentes",
  },
  {
    href: "/admin/configuracoes/cores",
    label: "Aparência",
  },
  {
    href: "/admin/configuracoes/seo",
    label: "SEO",
  },
];

export function SettingsNavigation() {
  const pathname = usePathname();

  return (
    <div className="mb-8 flex flex-wrap gap-3 border-b pb-4">
      {items.map((item) => {
        const active = pathname === item.href;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={
              active
                ? "rounded-lg bg-red-600 px-5 py-2 font-medium text-white"
                : "rounded-lg border border-gray-300 px-5 py-2 font-medium transition hover:bg-gray-100"
            }
          >
            {item.label}
          </Link>
        );
      })}
    </div>
  );
}