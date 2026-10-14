"use client";

import { useState } from "react";
import clsx from "clsx";
import Link from "next/link";
import { Milk, ChevronRight, Scale, MapPin, CalendarCheck, MessageCircle, Tag, Info, Camera, Search, Handshake, Truck } from "lucide-react";
import { LOTES, REFERENCIA, type Lote } from "@/lib/gado";
import { ARROBA_KG, arrobas, brl, kg } from "@/lib/format";
import { linkWhatsApp } from "@/lib/tenant";
import { Badge } from "@/components/ui/badge";
import { Quantidade } from "@/components/ui/quantidade";
import { FotoGado } from "@/components/gado/foto-gado";
import { GaleriaGado } from "@/components/gado/galeria";

function valorLote(l: Lote, cabecas: number) {
  const p = REFERENCIA[l.raca];
  return p.unidade === "arroba" ? (l.pesoMedioKg / ARROBA_KG) * p.preco * cabecas : p.preco * cabecas;
}

export default function Gado() {
  const [sel, setSel] = useState<Lote>(LOTES[0]);
  const [cabecas, setCabecas] = useState(LOTES[0].cabecas);
  const ref = REFERENCIA[sel.raca];

  return (
    <main className="pb-8">
      <section className="relative isolate overflow-hidden bg-noite text-white">
        <FotoGado
          nome="pasto-palmeiras"
          alt="Gado da Nova Canaã no pasto entre palmeiras"
          sizes="100vw"
          prioridade
          className="absolute inset-0 -z-10 w-full h-full object-[center_40%]"
        />
        <div className="absolute inset-0 -z-10 bg-noite/50 sm:bg-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-noite via-noite/85 to-noite/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-acai-950/90 via-transparent to-transparent" />
        <div className="px-4 sm:px-6 lg:px-12 pt-12 pb-16 lg:pt-20 lg:pb-24 max-w-3xl">
          <Badge variant="noite" className="border border-ouro-500/40" icon={<Scale size={12} />}>Pesagem registrada no Agropeso</Badge>
          <h1 className="text-3xl sm:text-5xl font-black mt-4 leading-[1.08]">
            Gado da <span className="texto-ouro font-marca">Nova Canaã</span>
          </h1>
          <p className="font-bold text-ouro-300 mt-4">Gado pesado e identificado, criado a pasto.</p>
          <p className="text-sm sm:text-base text-white/75 mt-1.5 leading-relaxed">
            Nelore mestiço com Zebu e Girolando. Cada lote mostra o peso médio da última pesagem na balança do sítio; o valor
            final é combinado diretamente com o produtor.
          </p>
          <dl className="flex flex-wrap gap-x-8 gap-y-3 mt-7">
            {[
              [String(LOTES.reduce((t, l) => t + l.cabecas, 0)), "cabeças disponíveis"],
              [String(LOTES.length), "lotes à venda"],
              ["100%", "com brinco e pesagem"],
            ].map(([v, r]) => (
              <div key={r}>
                <dt className="text-2xl sm:text-3xl font-black text-ouro-400">{v}</dt>
                <dd className="text-xs text-white/60">{r}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="px-4 sm:px-6 lg:px-12 -mt-8 relative grid lg:grid-cols-12 gap-6 items-start">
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
                  "group w-full text-left bg-white rounded-2xl border overflow-hidden transition-all flex flex-col sm:flex-row",
                  ativo ? "border-acai-600 ring-2 ring-acai-100 shadow-md" : "border-linha hover:border-acai-200"
                )}
              >
                <div className="relative sm:w-56 shrink-0 aspect-[16/10] sm:aspect-auto overflow-hidden bg-noite-800">
                  <FotoGado
                    nome={l.foto}
                    alt={`Lote ${l.id}, ${l.raca}`}
                    sizes="(min-width: 640px) 224px, 100vw"
                    className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 bg-noite/80 backdrop-blur text-ouro-400 text-[11px] font-bold px-2 py-1 rounded-lg">
                    Lote {l.id}
                  </span>
                  <span className="absolute left-3 bottom-3 flex items-center gap-1 text-[10px] text-white/90 bg-noite/60 backdrop-blur px-2 py-0.5 rounded-md">
                    <Camera size={11} /> Foto do lote
                  </span>
                </div>
                <div className="flex-1 p-5">
                <div className="flex items-start gap-4">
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
            <div className="flex justify-between"><dt className="text-cinza">Referência</dt><dd>{brl(ref.preco)}/{ref.unidade}</dd></div>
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

      <section className="px-4 sm:px-6 lg:px-12 mt-14">
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <span className="text-[11px] font-bold tracking-[0.25em] uppercase text-acai-600">Direto do pasto</span>
            <h2 className="text-2xl font-black mt-1">Conheça a criação</h2>
            <p className="text-sm text-cinza mt-1">Fotos reais da Nova Canaã, feitas pelo sítio.</p>
          </div>
        </div>
        <GaleriaGado />
      </section>

      <section className="px-4 sm:px-6 lg:px-12 mt-14">
        <div className="relative isolate overflow-hidden rounded-3xl bg-noite text-white grid md:grid-cols-2">
          <div className="p-6 sm:p-8 flex flex-col justify-center">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.25em] uppercase text-ouro-400">
              <Milk size={14} /> Leite da Nova Canaã
            </span>
            <h2 className="text-2xl sm:text-3xl font-black mt-2">
              Do nosso Girolando <span className="texto-ouro font-marca">direto pra sua mesa</span>
            </h2>
            <p className="text-sm text-white/70 mt-3 leading-relaxed max-w-md">
              O rebanho Girolando também dá o leite fresco do sítio: ordenhado de manhã, resfriado no tanque e entregue gelado,
              em litro ou galão de 5 L.
            </p>
            <Link
              href="/produtos/?categoria=Leite"
              className="mt-5 self-start bg-ouro-400 hover:bg-ouro-500 text-noite font-bold text-sm px-4 py-2.5 rounded-xl flex items-center gap-1.5"
            >
              Pedir leite <ChevronRight size={16} />
            </Link>
          </div>
          <div className="relative min-h-[220px]">
            <FotoGado nome="girolando-cerca" alt="Girolando da Nova Canaã" sizes="(min-width: 768px) 50vw, 100vw" className="absolute inset-0 w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-noite via-noite/10 to-transparent" />
          </div>
        </div>
      </section>

      <section className="px-4 sm:px-6 lg:px-12 mt-14">
        <h2 className="text-2xl font-black">Como funciona a negociação</h2>
        <ol className="grid md:grid-cols-3 gap-3 mt-5">
          {[
            [Search, "Escolha o lote", "Veja raça, idade, peso médio e arrobas da última pesagem."],
            [Handshake, "Converse com o sítio", "Peça a proposta pelo WhatsApp e agende uma visita ao pasto."],
            [Truck, "Pesagem e retirada", "Os animais são pesados no dia, com o valor final fechado na balança."],
          ].map(([Icon, titulo, texto], i) => {
            const I = Icon as typeof Search;
            return (
              <li key={titulo as string} className="bg-white rounded-2xl border border-linha p-5 flex gap-4">
                <div className="w-11 h-11 rounded-xl bg-noite text-ouro-400 flex items-center justify-center shrink-0">
                  <I size={20} />
                </div>
                <div>
                  <p className="text-[11px] font-bold text-acai-600">Passo {i + 1}</p>
                  <p className="font-bold">{titulo as string}</p>
                  <p className="text-sm text-cinza mt-0.5">{texto as string}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    </main>
  );
}
