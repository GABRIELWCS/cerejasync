import { createClient } from "@/lib/supabase/server";

import { BrandDistributionCard } from "@/components/admin/dashboard/BrandDistributionCard";
import { KpiCard } from "@/components/admin/dashboard/KpiCard";
import { MonthlyRevenueCard } from "@/components/admin/dashboard/MonthlyRevenueCard";
import { MonthlyTicketCard } from "@/components/admin/dashboard/MonthlyTicketCard";
import { RecentCarsCard } from "@/components/admin/dashboard/RecentCarsCard";
import { RecentSalesCard } from "@/components/admin/dashboard/RecentSalesCard";
import { StockBars } from "@/components/admin/dashboard/mini-charts/StockBars";
import Image from "next/image";

import {
  BadgeDollarSign,
  CalendarDays,
  Car,
  CircleCheckBig,
  Wallet,
} from "lucide-react";

export default async function Dashboard() {
  const supabase = await createClient();

  // ===========================
  // Usuário
  // ===========================

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  // ===========================
  // Concessionária
  // ===========================

  const { data: dealership } = await supabase
    .from("dealerships")
    .select("id, name")
    .eq("user_id", user.id)
    .single();

  if (!dealership) return null;

  const dealershipId = dealership.id;

  // ===========================
  // Veículos
  // ===========================

  const { data: carsData } = await supabase
    .from("cars")
    .select("*")
    .eq("dealership_id", dealershipId)
    .order("id", { ascending: false });

  const cars = carsData ?? [];

  // ===========================
  // Vendas
  // ===========================

  const { data: salesData } = await supabase
    .from("sales")
      .select(`
        *,
        cars (
          brand,
          model,
          version,
          image
        )
      `)
    .eq("dealership_id", dealershipId)
    .order("sold_at", { ascending: false });

  const sales = salesData ?? [];

  // ===========================
  // Estatísticas Gerais
  // ===========================

  const inStock = cars.filter((car) => !car.sold).length;

  const sold = cars.filter((car) => car.sold).length;

  const totalRevenue = sales.reduce(
    (sum, sale) => sum + Number(sale.sale_price ?? 0),
    0
  );

  const averageTicket =
    sales.length > 0 ? totalRevenue / sales.length : 0;

  // ===========================
  // Estatísticas Mensais
  // ===========================

  const now = new Date();

  const currentMonthSales = sales.filter((sale) => {
    const soldDate = new Date(sale.sold_at);

    return (
      soldDate.getMonth() === now.getMonth() &&
      soldDate.getFullYear() === now.getFullYear()
    );
  });

  const monthlyRevenue = currentMonthSales.reduce(
    (sum, sale) => sum + Number(sale.sale_price ?? 0),
    0
  );

  const monthlyTicket =
    currentMonthSales.length > 0
      ? monthlyRevenue / currentMonthSales.length
      : 0;

  // ===========================
  // Histórico dos últimos 12 meses
  // ===========================

  const monthlyHistory = Array.from({ length: 12 }, (_, index) => {
    const date = new Date();

    date.setMonth(date.getMonth() - (11 - index));

    const month = date.getMonth();
    const year = date.getFullYear();

    const monthSales = sales.filter((sale) => {
      const soldDate = new Date(sale.sold_at);

      return (
        soldDate.getMonth() === month &&
        soldDate.getFullYear() === year
      );
    });

    const revenue = monthSales.reduce(
      (sum, sale) => sum + Number(sale.sale_price ?? 0),
      0
    );

    return {
      monthName: date.toLocaleDateString("pt-BR", {
        month: "short",
      }),
      revenue,
      ticket:
        monthSales.length > 0
          ? revenue / monthSales.length
          : 0,
      sales: monthSales.length,
    };
  });
// ===========================
// Formatação
// ===========================

function formatMoneyCompact(value: number) {
  const abs = Math.abs(value);

  if (abs >= 1_000_000_000) {
    return `R$ ${(value / 1_000_000_000)
      .toFixed(2)
      .replace(".", ",")} bi`;
  }

  if (abs >= 1_000_000) {
    return `R$ ${(value / 1_000_000)
      .toFixed(2)
      .replace(".", ",")} mi`;
  }

  if (abs >= 1_000) {
    return `R$ ${(value / 1_000)
      .toFixed(2)
      .replace(".", ",")} mil`;
  }

  return value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });
}

// ===========================
// Data Atual
// ===========================

const today = new Date();

const weekDay = today.toLocaleDateString("pt-BR", {
  weekday: "long",
});

const fullDate = today.toLocaleDateString("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

// ===========================
// Renderização
// ===========================

return (
  <main className="min-h-screen bg-slate-50 p-10">
    <div className="mx-auto max-w-[1700px]">

      {/* ================= CABEÇALHO ================= */}

      <div
        className="relative overflow-hidden rounded-[40px] border border-white/70 px-16 py-14 shadow-[0_25px_70px_rgba(15,23,42,.08)]"
        style={{
          background: `
            radial-gradient(circle at top left,#dc262620 0%,transparent 38%),
            radial-gradient(circle at bottom right,#10b98118 0%,transparent 42%),
            linear-gradient(135deg,#ffffff 0%,#fff8f8 45%,#f8fffc 100%)
          `,
        }}
      >

        {/* Glow */}

          <div
            className="absolute -left-32 -top-32 h-[420px] w-[420px] rounded-full blur-[140px]"
            style={{
              background: "rgba(184, 15, 42, 0.15)",
            }}
          />

        <div className="absolute -right-32 -bottom-32 h-[420px] w-[420px] rounded-full bg-emerald-500/15 blur-[140px]" />

        <div className="absolute left-1/2 top-1/2 h-[560px] w-[560px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-r from-red-500/5 via-transparent to-emerald-500/5 blur-[180px]" />

        {/* Bolinhas */}

          <div
            className="absolute left-20 top-14 h-3 w-3 rounded-full"
            style={{
              background: "var(--cereja)",
              opacity: 0.7,
            }}
          />
        <div className="absolute right-40 top-16 h-2 w-2 rounded-full bg-emerald-400/70" />
            <div
              className="absolute bottom-14 left-1/3 h-2.5 w-2.5 rounded-full"
              style={{
                background: "var(--cereja-light)",
              }}
            />

        <div className="relative z-10 flex items-center justify-between gap-20">

          {/* ================= ESQUERDA ================= */}

          <div className="flex flex-1 items-center gap-14 min-w-0">

            <div className="relative w-[250px] shrink-0">

               <div
                  className="absolute inset-0 rounded-full blur-[120px]"
                  style={{
                    background: "rgba(184, 15, 42, 0.15)",
                  }}
                />

               <div className="absolute inset-0 rounded-full bg-emerald-400/10 blur-[90px]" />

              <Image
                src="/images/mascote.png"
                alt="Mascote CerejaSync"
                width={250}
                height={250}
                priority
                className="float-mascot relative z-10 h-auto w-full cursor-pointer drop-shadow-[0_20px_35px_rgba(0,0,0,.18)] transition-all duration-300 hover:scale-110"
              />

            </div>

            <div className="flex-1 min-w-0">

              <span
                className="inline-flex rounded-full px-5 py-1.5 text-[11px] font-bold uppercase tracking-[0.35em] text-white shadow-lg"
                style={{
                  background: "linear-gradient(135deg, var(--cereja), var(--cereja-hover))",
                }}
              >
                {dealership.name}
              </span>

              <h1 className="mt-5 whitespace-nowrap text-[64px] font-black leading-none tracking-[-0.05em] text-zinc-900">
                Painel Administrativo
              </h1>

              <p className="mt-5 max-w-[720px] text-xl leading-9 text-zinc-500">
                Acompanhe indicadores, vendas, estoque e desempenho da sua
                concessionária em tempo real através do CerejaSync.
              </p>

            </div>

          </div>

          {/* ================= DIREITA ================= */}

          <div className="relative w-[360px] shrink-0 overflow-hidden rounded-[32px] border border-white/70 bg-white/85 p-8 shadow-[0_20px_45px_rgba(15,23,42,.10)] backdrop-blur-xl">

            <div className="absolute -right-16 -top-16 h-36 w-36 rounded-full bg-red-500/10 blur-3xl" />

            <div className="absolute -bottom-16 -left-16 h-32 w-32 rounded-full bg-emerald-500/10 blur-3xl" />

                <div
                  className="absolute left-0 top-0 h-full w-[6px] rounded-full"
                  style={{
                    background:
                      "linear-gradient(to bottom, var(--cereja), #D91C3C, #10B981)",
                  }}
                />

            <div className="relative">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-zinc-400">
                    Hoje
                  </p>

                  <h3 className="mt-4 text-4xl font-black capitalize text-zinc-900">
                    {weekDay}
                  </h3>

                  <p className="mt-2 text-lg capitalize text-zinc-500">
                    {fullDate}
                  </p>

                </div>

                 <div
                    className="rounded-3xl p-4 shadow-lg"
                    style={{
                      background: "linear-gradient(135deg, var(--cereja-light), #ffffff)",
                    }}
                  >

                  <CalendarDays
                    size={28}
                    style={{
                      color: "var(--cereja)",
                    }}
                  />

                </div>

              </div>

              <div className="my-7 h-px bg-gradient-to-r from-transparent via-zinc-200 to-transparent" />

              <div className="flex items-center justify-between">

                <div className="flex items-center gap-3">

                  <span className="relative flex h-3 w-3">

                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />

                    <span className="relative inline-flex h-3 w-3 rounded-full bg-emerald-500" />

                  </span>

                  <div>

                    <p className="font-semibold text-zinc-900">
                      Sistema Online
                    </p>

                    <p className="text-xs text-zinc-400">
                      Dados sincronizados em tempo real
                    </p>

                  </div>

                </div>

                <span className="rounded-full bg-gradient-to-r from-emerald-500 to-emerald-600 px-4 py-1.5 text-xs font-bold text-white shadow-lg">
                  ONLINE
                </span>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= KPI CARDS ================= */}

      <div className="mt-10 grid gap-6 lg:grid-cols-2">

        <KpiCard
          title="ESTOQUE"
          value={inStock.toString()}
          subtitle="Veículos disponíveis"
          footer=""
          icon={Car}
          color="#2563EB"
        >
          <StockBars />
        </KpiCard>

        <KpiCard
          title="VENDIDOS"
          value={sold.toString()}
          subtitle="Veículos vendidos este mês"
          footer={`${sold} vendas registradas`}
          icon={CircleCheckBig}
          color="#16A34A"
        />

          <KpiCard
            title="FATURAMENTO"
            value={totalRevenue.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
            subtitle="Receita acumulada"
            footer={`${sales.length} venda${sales.length !== 1 ? "s" : ""} realizada${sales.length !== 1 ? "s" : ""}`}
            icon={BadgeDollarSign}
            color="#A30D24"
         />
      

          <KpiCard
            title="TICKET MÉDIO"
            value={averageTicket.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
            subtitle="Média por venda"
            footer={`${sales.length} venda${sales.length !== 1 ? "s" : ""} analisada${sales.length !== 1 ? "s" : ""}`}
            icon={Wallet}
            color="#10B981"
          />

      </div>

      {/* ================= GRÁFICOS ================= */}

      <div className="mt-10 grid gap-6 lg:grid-cols-2">

        <MonthlyRevenueCard
          value={formatMoneyCompact(monthlyRevenue)}
          subtitle="Receita do mês atual"
          data={monthlyHistory}
        />

        <MonthlyTicketCard
          value={formatMoneyCompact(monthlyTicket)}
          subtitle="Média das vendas do mês"
          data={monthlyHistory}
        />

      </div>

      {/* ================= DISTRIBUIÇÃO POR MARCA ================= */}

      <div className="mt-10">

        <BrandDistributionCard
          cars={cars}
        />

      </div>

      {/* ================= ÚLTIMAS VENDAS E VEÍCULOS ================= */}

      <div className="mt-10 grid gap-6 lg:grid-cols-2">

        <RecentSalesCard
          sales={sales}
        />

        <RecentCarsCard
          cars={cars}
        />

      </div>

    </div>

  </main>
);
}
