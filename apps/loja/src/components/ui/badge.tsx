import React from "react";
import clsx from "clsx";

export type BadgeVariant = "acai" | "ouro" | "noite" | "mata" | "alerta" | "muted";

const variantes: Record<BadgeVariant, string> = {
  acai: "bg-acai-100 text-acai-700 border border-acai-200",
  ouro: "bg-ouro-100 text-ouro-700 border border-ouro-300",
  noite: "bg-noite text-ouro-400",
  mata: "bg-mata-100 text-mata border border-[#B7E1CD]",
  alerta: "bg-[#FCE8E6] text-alerta border border-[#FAD2CF]",
  muted: "bg-creme text-cinza border border-linha",
};

export function Badge({
  variant = "acai",
  icon,
  className,
  children,
}: {
  variant?: BadgeVariant;
  icon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-bold select-none whitespace-nowrap",
        variantes[variant],
        className
      )}
    >
      {icon}
      {children}
    </span>
  );
}
