"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { ChevronLeft, Leaf, Calendar, Package, Truck, MessageCircle, ShoppingBag, ShieldCheck } from "lucide-react";
import { getProduto, PRODUTOS } from "@/lib/produtos";
import { adicionar } from "@/lib/carrinho";
import { brl } from "@/lib/format";
import { TENANT, linkWhatsApp } from "@/lib/tenant";
import { ProdutoArte } from "@/components/ui/produto-arte";
import { ProdutoCard } from "@/components/ui/produto-card";
import { Quantidade } from "@/components/ui/quantidade";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";

function Detalhe() {
  const router = useRouter();
  const produto = getProduto(useSearchParams().get("id") ?? "") ?? PRODUTOS[0];
  const [qtd, setQtd] = useState(produto.passo);
  const relacionados = PRODUTOS.filter((p) => p.categoria === produto.categoria && p.id !== produto.id).slice(0, 4);

  return (
    <main className="px-4 sm:px-6 lg:px-12 py-6">
      <button onClick={() => router.back()} className="flex items-center gap-1 text-sm font-semibold text-cinza hover:text-acai-700 mb-4">
        <ChevronLeft size={18} /> Voltar
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <div className="lg:col-span-6">
          <ProdutoArte produto={produto} grande className="aspect-square sm:aspect-[4/3] rounded-3xl" />
        </div>

        <div className="lg:col-span-6">
          <div className="flex flex-wrap gap-2">
            <Badge variant="acai">{produto.categoria}</Badge>
            <Badge variant="mata" icon={<Leaf size={11} />}>Produzido no sítio</Badge>
            {produto.destaque && <Badge variant="ouro">★ Mais vendido</Badge>}
          </div>
          <h1 className="text-2xl sm:text-3xl font-black mt-3">{produto.nome}</h1>
          <p className="text-cinza mt-2 leading-relaxed">{produto.descricao}</p>

          <div className="mt-5 bg-white rounded-2xl border border-linha p-5">
            <div className="flex items-end justify-between gap-4">
              <div>
                <span className="text-xs text-cinza">{produto.sobConsulta ? "Valor de referência" : `Preço por ${produto.unidade}`}</span>
                <p className="text-3xl font-black text-acai-800">
                  {brl(produto.preco)}
                  {produto.sobConsulta && <span className="text-base text-cinza font-semibold">/{produto.unidade}</span>}
                </p>
              </div>
              {!produto.sobConsulta && <Quantidade valor={qtd} onChange={setQtd} min={produto.passo} />}
            </div>

            {produto.sobConsulta ? (
              <div className="mt-5 grid sm:grid-cols-2 gap-2.5">
                <Link href="/gado/" className="inline-flex items-center justify-center gap-2 bg-noite text-ouro-400 font-bold text-sm px-4 py-3 rounded-xl">
                  Ver lotes e pesagens
                </Link>
                <a
                  href={linkWhatsApp(`Olá! Tenho interesse em ${produto.nome}.`)}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-acai-700 hover:bg-acai-600 text-white font-bold text-sm px-4 py-3 rounded-xl"
                >
                  <MessageCircle size={17} /> Negociar no WhatsApp
                </a>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between text-sm mt-4 pt-4 border-t border-linha">
                  <span className="text-cinza">Subtotal</span>
                  <span className="font-bold">{brl(produto.preco * qtd)}</span>
                </div>
                <div className="mt-4 grid sm:grid-cols-2 gap-2.5">
                  <Button
                    variant="gold"
                    size="lg"
                    leftIcon={<ShoppingBag size={18} />}
                    onClick={() => {
                      adicionar(produto.id, qtd);
                      toast(`${qtd} ${produto.unidade} de ${produto.nome} na sacola`);
                    }}
                  >
                    Pôr na sacola
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    onClick={() => {
                      adicionar(produto.id, qtd);
                      router.push("/checkout/");
                    }}
                  >
                    Comprar agora
                  </Button>
                </div>
              </>
            )}
          </div>

          <ul className="grid grid-cols-2 gap-3 mt-5 text-sm">
            <li className="flex items-center gap-2 text-cinza"><Calendar size={17} className="text-acai-600" />{produto.safra}</li>
            <li className="flex items-center gap-2 text-cinza"><Package size={17} className="text-acai-600" />{produto.estoque} {produto.sobConsulta ? "cabeças" : produto.unidade} em estoque</li>
            <li className="flex items-center gap-2 text-cinza"><Truck size={17} className="text-acai-600" />Entrega {TENANT.prazoEntrega}</li>
            <li className="flex items-center gap-2 text-cinza"><ShieldCheck size={17} className="text-acai-600" />Troca se chegar com problema</li>
          </ul>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section className="mt-12">
          <h2 className="text-lg font-bold mb-4">Combina com</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            {relacionados.map((p) => (
              <ProdutoCard key={p.id} produto={p} onAdd={() => toast(`${p.nome} na sacola`)} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Detalhe />
    </Suspense>
  );
}
