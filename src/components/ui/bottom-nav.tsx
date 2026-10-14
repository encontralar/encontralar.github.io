"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";
import { ShoppingBag } from "lucide-react";
import { NAV, isAtivo } from "./app-bar";

export function BottomNav() {
  const pathname = usePathname();
  if (pathname?.startsWith("/checkout") || pathname?.startsWith("/painel")) return null;

  const tabs = [...NAV, { label: "Sacola", href: "/carrinho/", icon: ShoppingBag }];

  return (
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-t border-linha py-2 px-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-lg">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map(({ href, label, icon: Icon }) => {
          const ativo = isAtivo(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex flex-col items-center py-1 px-3 rounded-xl transition-all active:scale-90",
                ativo ? "text-acai-700 font-bold" : "text-cinza"
              )}
            >
              <div className="relative">
                <Icon size={20} strokeWidth={ativo ? 2.5 : 1.8} />
                {ativo && <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-ouro-500 rounded-full" />}
              </div>
              <span className="text-[10px] mt-1">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
