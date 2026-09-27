"use client";

import clsx from "clsx";
import { Package, Truck, CheckCircle2, ClipboardList, MessageCircle, ShoppingBag } from "lucide-react";
import { pedidosStore, ETAPAS } from "@/lib/pedidos";
import { brl } from "@/lib/format";
import { Badge } from "@/components/ui/badge";

const ICONES = [ClipboardList, Package, Truck, CheckCircle2];

export default function Pedidos() {
  const pedidos = pedidosStore.use();
  return (
    <main className="px-4 sm:px-6 lg:px-12 py-6 max-w-4xl w-full mx-auto">
      <h1 className="text-2xl font-black">Meus pedidos</h1>
      <p className="text-sm text-cinza mb-5">Acompanhe da separação até a entrega</p>
      <div className="space-y-3">
        {pedidos.map((p) => {
          const etapa = ETAPAS.indexOf(p.etapa);
          return (
            <article key={p.numero} className="bg-white rounded-2xl border border-linha p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black">Pedido #{p.numero}</span>
                    <Badge variant={p.canal === "WhatsApp" ? "mata" : "acai"} icon={p.canal === "WhatsApp" ? <MessageCircle size={11} /> : <ShoppingBag size={11} />}>
                      {p.canal}
                    </Badge>
                  </div>
                  <p className="text-xs text-cinza mt-0.5">{p.data} · {p.cliente} · {p.bairro}</p>
                  <p className="text-sm mt-2">{p.itens}</p>
                </div>
                <div className="text-right">
                  <p className="font-black text-lg text-acai-800">{brl(p.total)}</p>
                  <p className="text-xs text-cinza">{p.pagamento}</p>
                </div>
              </div>
              <ol className="grid grid-cols-4 mt-5">
                {ETAPAS.map((nome, i) => {
                  const Icon = ICONES[i];
                  const feito = i <= etapa;
                  return (
                    <li key={nome} className="relative flex flex-col items-center text-center">
                      {i > 0 && <span className={clsx("absolute top-4 right-1/2 w-full h-0.5", feito ? "bg-acai-600" : "bg-linha")} />}
                      <span
                        className={clsx(
                          "relative z-10 w-8 h-8 rounded-full flex items-center justify-center",
                          i === etapa ? "bg-ouro-400 text-noite ring-4 ring-ouro-100" : feito ? "bg-acai-600 text-white" : "bg-linha text-cinza"
                        )}
                      >
                        <Icon size={15} />
                      </span>
                      <span className={clsx("text-[11px] mt-1.5", feito ? "font-bold text-tinta" : "text-cinza")}>{nome}</span>
                    </li>
                  );
                })}
              </ol>
            </article>
          );
        })}
      </div>
    </main>
  );
}
