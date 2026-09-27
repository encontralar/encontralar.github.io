"use client";

import { useState } from "react";
import clsx from "clsx";
import { Scale, MapPin, CalendarCheck, MessageCircle, Tag, Info } from "lucide-react";
import { LOTES, type Lote } from "@/lib/gado";
import { getProduto } from "@/lib/produtos";
import { ARROBA_KG, arrobas, brl, kg } from "@/lib/format";
import { linkWhatsApp } from "@/lib/tenant";
import { Badge } from "@/components/ui/badge";
import { Quantidade } from "@/components/ui/quantidade";
import { IconeProduto } from "@/components/ui/icone-produto";

function valorLote(l: Lote, cabecas: number) {
  const p = getProduto(l.produtoId);
  if (!p) return 0;
  return p.unidade === "arroba" ? (l.pesoMedioKg / ARROBA_KG) * p.preco * cabecas : p.preco * cabecas;
}

export default function Gado() {
  const [sel, setSel] = useState<Lote>(LOTES[0]);
  const [cabecas, setCabecas] = useState(LOTES[0].cabecas);
  const produto = getProduto(sel.produtoId);

  return (
    <main className="pb-8">
      <section className="bg-gradient-to-br from-noite via-acai-950 to-acai-900 text-white px-4 sm:px-6 lg:px-12 py-10">
        <Badge variant="noite" className="border border-ouro-500/40" icon={<Scale size={12} />}>Pesagem registrada no Agropeso</Badge>
        <h1 className="text-3xl sm:text-4xl font-black mt-3">
          Gado da <span className="texto-ouro font-marca">Nova Canaã</span>
        </h1>
        <p className="text-sm text-white/70 mt-2 max-w-2xl">
          Nelore mestiço com Zebu e Girolando, criados a pasto. Cada lote mostra o peso médio da última pesagem na balança do
          sítio. O valor final é combinado com o sítio.
        </p>
      </section>

      <div className="px-4 sm:px-6 lg:px-12 -mt-6 grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 space-y-3">
          {LOTES.map((l) => {
            const ativo = sel.id === l.id;
            return (
              <button
                key={l.id}
                onClick={() => {
                  setSel(l);
                  setCabecas(l.cabecas);
                }}
                className={clsx(
                  "w-full text-left bg-white rounded-2xl border p-5 transition-all",
                  ativo ? "border-acai-600 ring-2 ring-acai-100 shadow-md" : "border-linha hover:border-acai-200"
                )}
              >
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-noite flex items-center justify-center text-ouro-400 shrink-0">
                    <IconeProduto id={l.produtoId} size={28} />
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-black">Lote {l.id}</span>
                      <Badge variant="acai">{l.raca}</Badge>
                      <Badge variant="muted">{l.sexo}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5 text-xs text-cinza">
                      <span className="flex items-center gap-1"><MapPin size={13} />{l.pasto}</span>
                      <span className="flex items-center gap-1"><CalendarCheck size={13} />Pesado em {l.ultimaPesagem}</span>
                      <span>{l.idade}</span>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-2xl font-black">{l.cabecas}</p>
                    <p className="text-[11px] text-cinza -mt-1">cabeças</p>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3 mt-4 pt-4 border-t border-linha">
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-cinza">Peso médio</p>
                    <p className="font-black">{kg(l.pesoMedioKg)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-cinza">Arrobas/cab.</p>
                    <p className="font-black text-acai-700">{arrobas(l.pesoMedioKg)}</p>
                  </div>
                  <div>
                    <p className="text-[10px] uppercase tracking-wider text-cinza">Lote inteiro</p>
                    <p className="font-black">{brl(valorLote(l, l.cabecas))}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <aside className="lg:col-span-5 bg-white rounded-2xl border border-linha p-5 lg:sticky lg:top-20">
          <h2 className="font-bold flex items-center gap-2"><Tag size={17} className="text-acai-600" /> Simular proposta</h2>
          <p className="text-xs text-cinza mt-0.5">Lote {sel.id} · {sel.raca}</p>

          <div className="flex items-center justify-between mt-5">
            <span className="text-sm">Cabeças</span>
            <Quantidade valor={cabecas} onChange={(v) => setCabecas(Math.min(sel.cabecas, Math.max(1, v)))} min={1} />
          </div>
          <dl className="space-y-2 text-sm mt-5 pt-4 border-t border-linha">
            <div className="flex justify-between"><dt className="text-cinza">Peso estimado</dt><dd>{kg(sel.pesoMedioKg * cabecas)}</dd></div>
            <div className="flex justify-between"><dt className="text-cinza">Arrobas</dt><dd>{arrobas(sel.pesoMedioKg * cabecas)}</dd></div>
            {produto && (
              <div className="flex justify-between"><dt className="text-cinza">Referência</dt><dd>{brl(produto.preco)}/{produto.unidade}</dd></div>
            )}
          </dl>
          <div className="flex justify-between font-black text-lg mt-4 pt-4 border-t border-linha">
            <span>Estimativa</span><span className="text-acai-800">{brl(valorLote(sel, cabecas))}</span>
          </div>
          <a
            href={linkWhatsApp(`Olá! Quero uma proposta para ${cabecas} cabeça(s) do lote ${sel.id} (${sel.raca}), peso médio ${kg(sel.pesoMedioKg)}.`)}
            target="_blank"
            rel="noreferrer"
            className="mt-4 w-full inline-flex items-center justify-center gap-2 bg-acai-700 hover:bg-acai-600 text-white font-bold px-5 py-3.5 rounded-xl"
          >
            <MessageCircle size={18} /> Pedir proposta no WhatsApp
          </a>
          <p className="flex gap-1.5 text-[11px] text-cinza mt-3">
            <Info size={14} className="shrink-0" /> Estimativa com peso vivo (1 @ = {ARROBA_KG} kg). O valor final é combinado com o sítio.
          </p>
        </aside>
      </div>
    </main>
  );
}
