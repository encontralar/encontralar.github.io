"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ShoppingBag, MessageCircle, Home, Grid, Beef, Package, LayoutDashboard } from "lucide-react";
import { carrinhoStore, resumo } from "@/lib/carrinho";
import { TENANT, linkWhatsApp } from "@/lib/tenant";

export const NAV = [
  { label: "Início", href: "/", icon: Home },
  { label: "Produtos", href: "/produtos/", icon: Grid },
  { label: "Gado", href: "/gado/", icon: Beef },
  { label: "Pedidos", href: "/pedidos/", icon: Package },
];

export function isAtivo(pathname: string | null, href: string) {
  return href === "/" ? pathname === "/" : pathname?.startsWith(href.replace(/\/$/, ""));
}

export function Marca({ compacta }: { compacta?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 group shrink-0">
      <img src="/brand/icon.png" alt="" className="w-10 h-10 rounded-full ring-1 ring-ouro-500/50 object-cover" />
      <div className="leading-none">
        <span className="block text-[9px] font-bold tracking-[0.32em] text-acai-600 uppercase">Sítio Fazenda</span>
        <span className={clsx("block font-marca font-black text-ouro-400", compacta ? "text-lg" : "text-xl")}>
          {TENANT.nomeCurto}
        </span>
      </div>
    </Link>
  );
}

export function AppBar() {
  const pathname = usePathname();
  const { quantidade } = resumo(carrinhoStore.use());

  return (
    <header className="sticky top-0 z-50 w-full bg-noite/95 backdrop-blur-md border-b border-ouro-500/20 px-4 sm:px-6 lg:px-12 py-2.5">
      <div className="w-full flex items-center justify-between gap-4">
        <Marca />

        <nav className="hidden md:flex items-center gap-1.5">
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-medium transition-all",
                isAtivo(pathname, href)
                  ? "bg-acai-700 text-white font-semibold shadow-sm"
                  : "text-white/70 hover:text-white hover:bg-white/10"
              )}
            >
              <Icon size={17} />
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            href="/painel/"
            className="hidden lg:flex items-center gap-1.5 text-xs font-semibold text-white/60 hover:text-ouro-400 px-2.5 py-2"
          >
            <LayoutDashboard size={16} /> Painel do sítio
          </Link>
          <a
            href={linkWhatsApp("Olá! Vim pela loja do Sítio Nova Canaã.")}
            target="_blank"
            rel="noreferrer"
            className="p-2 text-white/70 hover:text-ouro-400 hover:bg-white/10 rounded-full transition-colors"
            aria-label="WhatsApp"
          >
            <MessageCircle size={20} />
          </a>
          <Link
            href="/carrinho/"
            className="flex items-center gap-2 bg-ouro-400 hover:bg-ouro-500 text-noite text-sm font-bold px-3.5 py-2 rounded-xl shadow-sm transition-all active:scale-95"
          >
            <ShoppingBag size={17} />
            <span className="hidden sm:inline">Sacola</span>
            {quantidade > 0 && (
              <span className="min-w-5 h-5 px-1 rounded-full bg-acai-700 text-white text-[11px] flex items-center justify-center">
                {quantidade}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
