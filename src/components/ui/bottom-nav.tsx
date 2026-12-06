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
    <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 bg-white/97 backdrop-blur-lg border-t border-linha py-2 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-2xl">
      <div className="max-w-md mx-auto flex items-center justify-around">
        {tabs.map(({ href, label, icon: Icon }) => {
          const ativo = isAtivo(pathname, href);
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                "flex flex-col items-center gap-1 px-2 py-1.5 rounded-xl transition-all duration-200 active:scale-95",
                ativo ? "text-acai-700 font-bold bg-acai-50" : "text-cinza hover:text-acai-700"
              )}
            >
              <div className="relative w-6 h-6 flex items-center justify-center">
                <Icon size={22} strokeWidth={ativo ? 2.5 : 1.8} />
                {ativo && <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-ouro-500 rounded-full" />}
              </div>
              <span className="text-[10px] font-bold">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
