"use client";

import Link from "next/link";
import { Trash2, Truck, ShoppingBag, ArrowRight } from "lucide-react";
import { carrinhoStore, resumo, alterar } from "@/lib/carrinho";
import { brl } from "@/lib/format";
import { TENANT } from "@/lib/tenant";
import { ProdutoArte } from "@/components/ui/produto-arte";
import { Quantidade } from "@/components/ui/quantidade";

export default function Carrinho() {
  const r = resumo(carrinhoStore.use());
  const falta = TENANT.freteGratisAcima - r.subtotal;

  if (r.itens.length === 0) {
    return (
      <main className="px-4 py-20 text-center">
        <div className="w-20 h-20 mx-auto rounded-full bg-acai-50 text-acai-600 flex items-center justify-center">
          <ShoppingBag size={36} />
        </div>
        <h1 className="text-xl font-black mt-4">Sua sacola está vazia</h1>
        <p className="text-sm text-cinza mt-1">Que tal começar pelo açaí batido hoje?</p>
        <Link href="/produtos/" className="inline-flex mt-6 bg-noite text-ouro-400 font-bold text-sm px-5 py-3 rounded-xl">
          Ver produtos
        </Link>
      </main>
    );
  }

  return (
    <main className="px-4 sm:px-6 lg:px-12 py-6">
      <h1 className="text-2xl font-black mb-5">Sacola</h1>
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-3">
          <div className="bg-white rounded-2xl border border-linha p-4">
            <div className="flex items-center gap-2 text-sm">
              <Truck size={18} className="text-acai-600" />
              {falta > 0 ? (
                <span>Faltam <b>{brl(falta)}</b> para o <b>frete grátis</b></span>
              ) : (
                <span className="font-bold text-mata">Você ganhou frete grátis!</span>
              )}
            </div>
            <div className="h-2 bg-acai-50 rounded-full mt-2.5 overflow-hidden">
              <div className="h-full bg-gradient-to-r from-acai-600 to-ouro-400 rounded-full transition-all" style={{ width: `${Math.min(100, (r.subtotal / TENANT.freteGratisAcima) * 100)}%` }} />
            </div>
          </div>

          {r.itens.map(({ produto, qtd, total }) => (
            <div key={produto.id} className="bg-white rounded-2xl border border-linha p-3 flex items-center gap-3.5">
              <ProdutoArte produto={produto} mini className="w-20 h-20 rounded-xl shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-sm leading-snug">{produto.nome}</p>
                <p className="text-xs text-cinza">{brl(produto.preco)} / {produto.unidade}</p>
                <div className="mt-2 sm:hidden"><Quantidade valor={qtd} onChange={(v) => alterar(produto.id, v)} /></div>
              </div>
              <div className="hidden sm:block"><Quantidade valor={qtd} onChange={(v) => alterar(produto.id, v)} /></div>
              <div className="text-right w-24 shrink-0">
                <p className="font-black">{brl(total)}</p>
                <button onClick={() => alterar(produto.id, 0)} className="text-xs text-cinza hover:text-alerta inline-flex items-center gap-1 mt-1">
                  <Trash2 size={13} /> Remover
                </button>
              </div>
            </div>
          ))}
        </div>

        <aside className="lg:col-span-4 bg-white rounded-2xl border border-linha p-5 lg:sticky lg:top-20">
          <h2 className="font-bold mb-3">Resumo</h2>
          <dl className="space-y-2 text-sm">
            <div className="flex justify-between"><dt className="text-cinza">Subtotal ({r.quantidade} itens)</dt><dd>{brl(r.subtotal)}</dd></div>
            <div className="flex justify-between"><dt className="text-cinza">Entrega</dt><dd>{r.frete ? brl(r.frete) : <span className="text-mata font-bold">Grátis</span>}</dd></div>
          </dl>
          <div className="flex justify-between font-black text-lg mt-4 pt-4 border-t border-linha">
            <span>Total</span><span className="text-acai-800">{brl(r.total)}</span>
          </div>
          <Link href="/checkout/" className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-ouro-400 hover:bg-ouro-500 text-noite font-bold px-5 py-3.5 rounded-xl">
            Finalizar pedido <ArrowRight size={18} />
          </Link>
          <Link href="/produtos/" className="mt-2 w-full inline-flex justify-center text-sm font-semibold text-acai-700 py-2">
            Continuar comprando
          </Link>
        </aside>
      </div>
    </main>
  );
}
