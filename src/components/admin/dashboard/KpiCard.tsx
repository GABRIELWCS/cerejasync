import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";

type KpiCardProps = {
  title: string;
  value: string;
  subtitle: string;
  footer: string;
  icon: LucideIcon;
  color: string;
  children?: ReactNode;
};

export function KpiCard({
  title,
  value,
  subtitle,
  footer,
  icon: Icon,
  color,
  children,
}: KpiCardProps) {
  return (
    <div
      className="group relative h-[180px] overflow-hidden rounded-[30px] border border-white/70 bg-white/90 p-7 backdrop-blur-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_25px_60px_rgba(15,23,42,.10)]"
      style={{
        background: `
          radial-gradient(circle at top left, ${color}12 0%, transparent 42%),
          linear-gradient(135deg,#ffffff 0%,#fcfcfc 100%)
        `,
      }}
    >
      {/* Glow */}
      <div
        className="absolute -left-24 -top-24 h-56 w-56 rounded-full blur-[90px] opacity-60 transition-all duration-700 group-hover:scale-125"
        style={{
          background:
            color === "#DC2626"
              ? "rgba(184,15,42,.22)"
              : `${color}25`,
        }}
      />

      {/* Barra lateral */}
      <div
        className="absolute left-0 top-0 h-full w-[5px]"
        style={{
          background: `linear-gradient(to bottom, ${color}, ${color}90)`,
        }}
      />

      {/* Ícone */}
      <div className="absolute right-6 top-6">
        <div
          className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/60 shadow-lg transition-all duration-500 group-hover:scale-110 group-hover:rotate-6"
          style={{
            background:
              color === "#DC2626"
                ? "linear-gradient(135deg, rgba(184,15,42,.16), rgba(184,15,42,.06))"
                : `linear-gradient(135deg, ${color}18, ${color}08)`,
          }}
        >
          <Icon
            size={24}
            style={{ color }}
          />
        </div>
      </div>

      {/* Conteúdo */}
      <div className="relative z-10 flex h-full flex-col">
        <p className="text-[10px] font-bold uppercase tracking-[0.40em] text-zinc-400">
          {title}
        </p>

        <h2
          className="mt-3 text-[46px] font-black leading-none tracking-[-0.04em] text-zinc-900"
          title={value}
        >
          {value}
        </h2>

        <p className="mt-2 text-[15px] text-zinc-600">
          {subtitle}
        </p>

        {footer && (
          <p
            className="mt-1 text-sm font-semibold"
            style={{ color }}
          >
            {footer}
          </p>
        )}

        <div className="mt-auto flex items-end justify-end">
          {children}
        </div>
      </div>

      {/* Brilho */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-white/50 to-transparent" />
    </div>
  );
}