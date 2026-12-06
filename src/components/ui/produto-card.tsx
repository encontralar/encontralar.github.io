"use client";

import React from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import type { Produto } from "@/lib/produtos";
import { adicionar } from "@/lib/carrinho";
import { brl } from "@/lib/format";
import { ProdutoArte } from "./produto-arte";
import { Badge } from "./badge";

export function ProdutoCard({ produto, onAdd }: { produto: Produto; onAdd?: (p: Produto) => void }) {
  const baixo = produto.estoque < 20;
  const [tocado, setTocado] = React.useState(false);

  return (
    <Link
      href={`/produto/?id=${produto.id}`}
      onMouseEnter={() => setTocado(true)}
      onMouseLeave={() => setTocado(false)}
      className="group relative bg-white rounded-2xl border border-linha overflow-hidden flex flex-col card-hover-effect hover:border-ouro-300/50"
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <ProdutoArte
          produto={produto}
          className="absolute inset-0 w-full h-full"
          grande
        />
        {produto.destaque && (
          <Badge variant="noite" className="absolute top-3 left-3 z-10 shadow-lg">★ Mais vendido</Badge>
        )}
        {baixo && (
          <Badge variant="alerta" className="absolute top-3 right-3 z-10 shadow-lg">Últimas</Badge>
        )}
        <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <span className="text-[10px] uppercase font-bold text-mata bg-white/90 backdrop-blur px-2 py-0.5 rounded-md shadow-sm">EncontraLar</span>
          <button
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              adicionar(produto.id, produto.passo);
              onAdd?.(produto);
            }}
            className="w-10 h-10 rounded-xl bg-ouro-400 text-noite flex items-center justify-center shadow-lg shadow-ouro-400/30 hover:bg-ouro-500 active:scale-90 transition-all"
            aria-label={`Adicionar ${produto.nome}`}
          >
            <Plus size={16} strokeWidth={2.5} />
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <span className="text-[10px] uppercase font-bold text-acai-600 tracking-wider">{produto.categoria}</span>
        <h3 className="text-sm font-bold text-tinta leading-snug mt-1 group-hover:text-acai-700 transition-colors">{produto.nome}</h3>
        <p className="text-xs text-cinza mt-1.5 line-clamp-1">{produto.resumo}</p>

        <div className="mt-auto pt-3.5 flex items-end justify-between gap-3">
          <div>
            <span className="text-[10px] text-cinza block">por {produto.unidade}</span>
            <p className="text-lg font-black text-acai-800">{brl(produto.preco)}</p>
          </div>
          <div className="h-8 w-8 rounded-xl bg-acai-50 flex items-center justify-center text-acai-700 text-xs font-bold group-hover:bg-acai-700 group-hover:text-white transition-colors">+</div>
        </div>
      </div>
    </Link>
  );
}
