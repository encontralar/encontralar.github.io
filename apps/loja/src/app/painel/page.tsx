"use client";

import clsx from "clsx";
import { TrendingUp, Package, Truck, Scale, AlertTriangle, MessageCircle, ShoppingBag, ChevronRight } from "lucide-react";
import { pedidosStore, avancar, ETAPAS } from "@/lib/pedidos";
import { PRODUTOS } from "@/lib/produtos";
import { LOTES, PESAGENS_HOJE } from "@/lib/gado";
import { arrobas, brl, kg } from "@/lib/format";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toast";
import { IconeProduto } from "@/components/ui/icone-produto";

const VENDAS_MES = [
  { nome: "Açaí", valor: 18600 },
  { nome: "Gado", valor: 14700 },
  { nome: "Castanha", valor: 7130 },
  { nome: "Cacau", valor: 4320 },
  { nome: "Cupuaçu", valor: 3570 },
];

const corEtapa = { Recebido: "ouro", Separando: "acai", "Saiu para entrega": "noite", Entregue: "mata" } as const;

export default function Painel() {
  const pedidos = pedidosStore.use();
  const abertos = pedidos.filter((p) => p.etapa !== "Entregue");
  const hoje = pedidos.filter((p) => p.data.startsWith("Hoje"));
  const baixo = PRODUTOS.filter((p) => !p.sobConsulta && p.estoque < 40);
  const max = Math.max(...VENDAS_MES.map((v) => v.valor));

  const kpis = [
    { icon: ShoppingBag, rotulo: "Pedidos hoje", valor: String(hoje.length), extra: `${brl(hoje.reduce((s, p) => s + p.total, 0))}` },
    { icon: TrendingUp, rotulo: "Faturamento no mês", valor: brl(48320).replace(",00", ""), extra: "+12% vs. agosto" },
    { icon: Truck, rotulo: "Em aberto", valor: String(abertos.length), extra: "separando ou em rota" },
    { icon: Scale, rotulo: "Gado à venda", valor: `${LOTES.reduce((s, l) => s + l.cabecas, 0)} cab.`, extra: `${LOTES.length} lotes` },
  ];

  return (
    <main className="px-4 sm:px-6 lg:px-12 py-6 pb-12">
      <div className="flex flex-wrap items-end justify-between gap-3 mb-5">
        <div>
          <p className="text-xs font-bold tracking-[0.2em] uppercase text-acai-600">Painel do sítio</p>
          <h1 className="text-2xl font-black">Bom dia, Nova Canaã</h1>
        </div>
        <Badge variant="ouro">Visão do produtor · AgroFlow</Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {kpis.map(({ icon: Icon, rotulo, valor, extra }, i) => (
          <div key={rotulo} className={clsx("rounded-2xl p-4 border", i === 0 ? "bg-noite text-white border-noite" : "bg-white border-linha")}>
            <div className="flex items-center justify-between">
              <span className={clsx("text-xs", i === 0 ? "text-white/60" : "text-cinza")}>{rotulo}</span>
              <Icon size={18} className={i === 0 ? "text-ouro-400" : "text-acai-600"} />
            </div>
            <p className="text-2xl font-black mt-1.5">{valor}</p>
            <p className={clsx("text-[11px] mt-0.5", i === 0 ? "text-ouro-300" : "text-cinza")}>{extra}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-12 gap-4 mt-4 items-start">
        <section className="lg:col-span-8 bg-white rounded-2xl border border-linha p-5">
          <h2 className="font-bold mb-3 flex items-center gap-2"><Package size={17} className="text-acai-600" /> Pedidos</h2>
          <div className="overflow-x-auto -mx-5 px-5">
            <table className="w-full text-sm min-w-[640px]">
              <thead>
                <tr className="text-left text-xs text-cinza">
                  <th className="font-semibold pb-2">#</th>
                  <th className="font-semibold pb-2">Cliente</th>
                  <th className="font-semibold pb-2">Canal</th>
                  <th className="font-semibold pb-2 pr-6 text-right">Total</th>
                  <th className="font-semibold pb-2">Etapa</th>
                  <th />
                </tr>
              </thead>
              <tbody>
                {pedidos.map((p) => (
                  <tr key={p.numero} className="border-t border-linha">
                    <td className="py-3 font-bold">#{p.numero}</td>
                    <td className="py-3">
                      <p className="font-semibold">{p.cliente}</p>
                      <p className="text-xs text-cinza line-clamp-1">{p.itens}</p>
                    </td>
                    <td className="py-3">
                      <span className="inline-flex items-center gap-1 text-xs text-cinza">
                        {p.canal === "WhatsApp" ? <MessageCircle size={13} className="text-mata" /> : <ShoppingBag size={13} className="text-acai-600" />}
                        {p.canal}
                      </span>
                    </td>
                    <td className="py-3 pr-6 text-right font-bold whitespace-nowrap">{brl(p.total)}</td>
                    <td className="py-3"><Badge variant={corEtapa[p.etapa]}>{p.etapa}</Badge></td>
                    <td className="py-3 text-right">
                      {p.etapa !== "Entregue" && (
                        <button
                          onClick={() => {
                            avancar(p.numero);
                            toast(`#${p.numero} → ${ETAPAS[ETAPAS.indexOf(p.etapa) + 1]}`);
                          }}
                          className="inline-flex items-center gap-0.5 text-xs font-bold text-acai-700 hover:bg-acai-50 px-2 py-1.5 rounded-lg"
                        >
                          Avançar <ChevronRight size={14} />
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="lg:col-span-4 space-y-4">
          <section className="bg-white rounded-2xl border border-linha p-5">
            <h2 className="font-bold mb-3">Vendas no mês</h2>
            <ul className="space-y-2.5">
              {VENDAS_MES.map((v) => (
                <li key={v.nome}>
                  <div className="flex justify-between text-xs mb-1"><span className="font-semibold">{v.nome}</span><span className="text-cinza">{brl(v.valor)}</span></div>
                  <div className="h-2 rounded-full bg-acai-50 overflow-hidden">
                    <div className="h-full rounded-full bg-gradient-to-r from-acai-700 to-acai-600" style={{ width: `${(v.valor / max) * 100}%` }} />
                  </div>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-white rounded-2xl border border-linha p-5">
            <h2 className="font-bold mb-3 flex items-center gap-2"><AlertTriangle size={17} className="text-ouro-600" /> Estoque baixo</h2>
            <ul className="space-y-2 text-sm">
              {baixo.map((p) => (
                <li key={p.id} className="flex justify-between">
                  <span className="flex items-center gap-2"><IconeProduto id={p.id} size={16} className="text-acai-600" />{p.nome}</span>
                  <span className={clsx("font-bold", p.estoque < 20 ? "text-alerta" : "text-ouro-700")}>{p.estoque} {p.unidade.split(" ")[0]}{p.estoque > 1 && !p.unidade.startsWith("kg") ? "s" : ""}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <section className="lg:col-span-12 bg-noite text-white rounded-2xl p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <h2 className="font-bold flex items-center gap-2"><Scale size={17} className="text-ouro-400" /> Pesagens de hoje · Agropeso</h2>
            <span className="text-xs text-white/50">Balança 01 · Curral</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm min-w-[520px]">
              <thead>
                <tr className="text-left text-xs text-white/50">
                  <th className="font-semibold pb-2">Hora</th><th className="font-semibold pb-2">Brinco</th><th className="font-semibold pb-2">Lote</th>
                  <th className="font-semibold pb-2">Raça</th><th className="font-semibold pb-2 text-right">Peso</th><th className="font-semibold pb-2 text-right">Arrobas</th>
                </tr>
              </thead>
              <tbody>
                {PESAGENS_HOJE.map((p) => (
                  <tr key={p.brinco} className="border-t border-white/10">
                    <td className="py-2.5 text-white/60">{p.hora}</td>
                    <td className="py-2.5 font-bold text-ouro-400">{p.brinco}</td>
                    <td className="py-2.5">{p.lote}</td>
                    <td className="py-2.5">{p.raca}</td>
                    <td className="py-2.5 text-right">{kg(p.pesoKg, 1)}</td>
                    <td className="py-2.5 text-right font-bold">{arrobas(p.pesoKg)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
