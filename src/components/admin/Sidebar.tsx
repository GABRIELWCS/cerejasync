import Link from "next/link";
import Image from "next/image";

import {
  LayoutDashboard,
  Car,
  PlusCircle,
  DollarSign,
  Target,
  Settings,
  LogOut,
} from "lucide-react";

import { createClient } from "@/lib/supabase/server";

const menuItems = [
  {
    href: "/admin/dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
  },
  {
    href: "/admin/estoque",
    label: "Estoque",
    icon: Car,
  },
  {
    href: "/admin/novo-veiculo",
    label: "Novo veículo",
    icon: PlusCircle,
  },
  {
    href: "/admin/vendas",
    label: "Vendas",
    icon: DollarSign,
  },
  {
    href: "/admin/oportunidades",
    label: "Oportunidades",
    icon: Target,
  },
  {
    href: "/admin/configuracoes",
    label: "Configurações",
    icon: Settings,
  },
];

export async function Sidebar() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  let dealershipName = "";

  if (user) {
    const { data } = await supabase
      .from("dealerships")
      .select("name")
      .eq("user_id", user.id)
      .single();

    dealershipName = data?.name ?? "";
  }

  return (
    <aside className="fixed left-0 top-0 flex h-screen w-64 flex-col bg-gray-950 text-white shadow-xl">
      {/* Logo */}
      <div className="border-b border-gray-800 px-6 py-8">
        <div className="flex items-center gap-3">
          <Image
            src="/images/logocereja.png"
            alt="CerejaSync"
            width={52}
            height={52}
            priority
          />

          <div>
            <h2 className="text-2xl font-extrabold leading-none">
              <span className="text-white">Cereja</span>
              <span className="text-red-500">Sync</span>
            </h2>

            <p className="mt-1 text-xs text-gray-400">
              Tecnologia Empresarial
            </p>
          </div>
        </div>

        <div className="mt-8">
          <p className="text-xs uppercase tracking-widest text-gray-500">
            Concessionária
          </p>

          <h3 className="mt-2 text-lg font-semibold">
            {dealershipName}
          </h3>

          <p className="text-sm text-gray-500">
            Administrador
          </p>
        </div>
      </div>

      {/* Menu */}
      <nav className="flex-1 space-y-2 px-4 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-red-600"
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* Rodapé */}
      <div className="border-t border-gray-800 p-4">
        <Link
          href="/admin/logout"
          className="flex items-center gap-3 rounded-xl px-4 py-3 text-red-400 transition hover:bg-red-600 hover:text-white"
        >
          <LogOut size={20} />
          Sair
        </Link>
      </div>
    </aside>
  );
}