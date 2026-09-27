"use client";

import Link from "next/link";
import { Plus, MessageCircle, Leaf } from "lucide-react";
import type { Produto } from "@/lib/produtos";
import { adicionar } from "@/lib/carrinho";
import { brl } from "@/lib/format";
import { ProdutoArte } from "./produto-arte";
import { Badge } from "./badge";

export function ProdutoCard({ produto, onAdd }: { produto: Produto; onAdd?: (p: Produto) => void }) {
  const baixo = produto.estoque < 20 && !produto.sobConsulta;
  return (
    <Link
      href={`/produto/?id=${produto.id}`}
      className="bg-white rounded-2xl border border-linha overflow-hidden flex flex-col card-hover-effect group"
    >
      <div className="relative">
        <ProdutoArte produto={produto} className="aspect-[4/3]" />
        <div className="absolute top-2.5 left-2.5 flex gap-1.5">
          {produto.destaque && <Badge variant="noite">★ Mais vendido</Badge>}
          {baixo && <Badge variant="alerta">Últimas unidades</Badge>}
        </div>
        <div className="absolute bottom-2.5 left-2.5 bg-white/95 backdrop-blur px-2 py-0.5 rounded-md flex items-center gap-1 text-[10px] font-bold text-mata shadow-sm">
          <Leaf size={11} /> Do sítio
        </div>
      </div>

      <div className="p-3.5 flex-1 flex flex-col">
        <span className="text-[10px] uppercase font-bold text-acai-600 tracking-wider">{produto.categoria}</span>
        <h3 className="text-sm font-bold text-tinta leading-snug mt-0.5 group-hover:text-acai-700 transition-colors">
          {produto.nome}
        </h3>
        <p className="text-xs text-cinza mt-1 line-clamp-1">{produto.resumo}</p>

        <div className="mt-auto pt-3 flex items-end justify-between gap-2">
          <div>
            {produto.sobConsulta ? (
              <>
                <span className="text-[10px] text-cinza block">Referência</span>
                <p className="text-sm font-black text-tinta">
                  {brl(produto.preco)}
                  <span className="text-[11px] font-semibold text-cinza">/{produto.unidade}</span>
                </p>
              </>
            ) : (
              <>
                <span className="text-[10px] text-cinza block">por {produto.unidade}</span>
                <p className="text-base font-black text-acai-800">{brl(produto.preco)}</p>
              </>
            )}
          </div>
          {produto.sobConsulta ? (
            <span className="flex items-center gap-1 text-xs font-bold text-acai-700 bg-acai-50 px-2.5 py-2 rounded-xl">
              <MessageCircle size={14} /> Negociar
            </span>
          ) : (
            <button
              onClick={(e) => {
                e.preventDefault();
                adicionar(produto.id, produto.passo);
                onAdd?.(produto);
              }}
              className="w-9 h-9 rounded-xl bg-ouro-400 text-noite hover:bg-ouro-500 flex items-center justify-center shadow-sm active:scale-90 transition-all"
              aria-label={`Adicionar ${produto.nome}`}
            >
              <Plus size={18} strokeWidth={2.5} />
            </button>
          )}
        </div>
      </div>
    </Link>
  );
}
