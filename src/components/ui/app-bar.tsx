"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ShoppingBag, MessageCircle, Home, Grid, Beef, Package, LayoutDashboard } from "lucide-react";
import { carrinhoStore, resumo } from "@/lib/carrinho";
import { TENANT, linkWhatsApp } from "@/lib/tenant";
import { Button } from "@/components/ui/button";

export const NAV = [
  { label: "Início", href: "/", icon: Home },
  { label: "Produtos", href: "/produtos/", icon: Grid },
  { label: "Games", href: "/produtos/?categoria=Games", icon: Beef },
  { label: "Pedidos", href: "/pedidos/", icon: Package },
];

export function isAtivo(pathname: string | null, href: string) {
  return href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));
}

export function Marca({ compacta }: { compacta?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group shrink-0">
      <div className="w-10 h-10 rounded-xl bg-ouro-400 flex items-center justify-center shadow-lg shadow-ouro-400/20 group-hover:shadow-ouro-400/40 transition-all">
        <ShoppingBag size={20} strokeWidth={2} className="text-noite" />
      </div>
      <div className="leading-none">
        <span className="block text-[9px] font-bold tracking-[0.32em] text-acai-600 uppercase opacity-80 group-hover:opacity-100 transition-opacity">EncontraLar</span>
        <span className={clsx("block font-marca font-black", compacta ? "text-lg" : "text-xl", "text-ouro-400")}>{TENANT.nomeCurto}</span>
      </div>
    </Link>
  );
}

export function AppBar() {
  const pathname = usePathname();
  const { quantidade } = resumo(carrinhoStore.use());

  return (
    <header className="sticky top-0 z-50 w-full bg-noite/97 backdrop-blur-lg border-b border-ouro-500/20 px-4 sm:px-6 lg:px-12 py-2.5 shadow-sm">
      <div className="w-full flex items-center justify-between gap-4">
        <Marca />

        <nav className="hidden md:flex items-center gap-1">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                isAtivo(pathname, href)
                  ? "bg-acai-700 text-white font-semibold shadow-lg shadow-acai-700/20"
                  : "text-white/60 hover:text-white hover:bg-white/5"
              )}
            >
              <Icon size={17} strokeWidth={2} />
              <span className="hidden md:inline">{label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            href="/painel/"
            className="hidden lg:flex items-center gap-2 text-xs font-semibold text-white/60 hover:text-ouro-400 px-3 py-2 rounded-xl hover:bg-white/5 transition-colors"
          >
            <LayoutDashboard size={16} strokeWidth={2} /> Painel do sítio
          </Link>
          <a
            href={linkWhatsApp("Olá! Vim pela loja EncontraLar.")}
            target="_blank"
            rel="noreferrer"
            className="p-2.5 text-white/70 hover:text-ouro-400 hover:bg-white/5 rounded-xl transition-colors"
            aria-label="WhatsApp"
          >
            <MessageCircle size={20} strokeWidth={2} />
          </a>
          <Link
            href="/carrinho/"
            className="flex items-center gap-2 bg-ouro-400 hover:bg-ouro-500 text-noite text-sm font-bold px-4 py-2.5 rounded-2xl shadow-lg shadow-ouro-400/25 transition-all active:scale-95"
          >
            <ShoppingBag size={17} strokeWidth={2} />
            <span className="hidden sm:inline">Sacola</span>
            {quantidade > 0 && (
              <span className="min-w-5 h-5 px-1.5 rounded-full bg-acai-700 text-white text-[10px] font-bold flex items-center justify-center">
                {quantidade}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
