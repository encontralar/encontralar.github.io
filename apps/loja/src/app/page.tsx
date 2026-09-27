"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, MapPin, Truck, Leaf, Tag, Check, Sparkles, Scale, ChevronRight, MessageCircle } from "lucide-react";
import clsx from "clsx";
import { PRODUTOS, CATEGORIAS, type Categoria } from "@/lib/produtos";
import { LOTES } from "@/lib/gado";
import { TENANT, linkWhatsApp } from "@/lib/tenant";
import { arrobas, kg } from "@/lib/format";
import { ProdutoCard } from "@/components/ui/produto-card";
import { Secao } from "@/components/ui/secao";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toast";
import { IconeCategoria } from "@/components/ui/icone-produto";
import { FotoGado } from "@/components/gado/foto-gado";

const FILTROS: ("Todos" | Categoria)[] = ["Todos", ...CATEGORIAS.map((c) => c.nome)];

export default function Home() {
  const router = useRouter();
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<(typeof FILTROS)[number]>("Todos");
  const [copiado, setCopiado] = useState(false);

  const vitrine = PRODUTOS.filter((p) => (filtro === "Todos" || p.categoria === filtro));

  return (
    <div className="pb-4">
      {/* Hero */}
      <section className="relative overflow-hidden bg-noite text-white px-4 sm:px-6 lg:px-12 pt-8 pb-14">
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_40%,rgba(126,12,168,0.45),transparent_70%)]" />
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Badge variant="noite" className="!bg-acai-900 border border-acai-700 uppercase tracking-wider" icon={<Sparkles size={12} />}>
              Colheita desta semana
            </Badge>
            <h1 className="mt-4 text-3xl sm:text-4xl xl:text-5xl font-black leading-[1.08]">
              Açaí, cacau, frutas e castanhas <br className="hidden sm:block" />
              <span className="texto-ouro font-marca">direto do sítio pra você.</span>
            </h1>
            <p className="text-sm lg:text-base text-white/70 mt-4 max-w-xl leading-relaxed">
              Açaí batido no dia, cacau seco ao sol, frutas da colheita, castanhas selecionadas e leite fresco do nosso rebanho. Da Nova Canaã
              para a sua mesa em {TENANT.prazoEntrega}.
            </p>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                router.push(`/produtos/?q=${encodeURIComponent(busca.trim())}`);
              }}
              className="mt-6 relative max-w-xl"
            >
              <input
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Busque açaí, cupuaçu, castanha…"
                className="w-full bg-white text-tinta text-sm font-medium pl-11 pr-28 py-4 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-ouro-400"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cinza" size={20} />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-acai-700 hover:bg-acai-600 text-white text-sm font-bold px-4 py-2.5 rounded-xl">
                Buscar
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-5 text-xs text-white/70">
              <span className="flex items-center gap-1.5"><MapPin size={15} className="text-ouro-400" />{TENANT.endereco}</span>
              <span className="flex items-center gap-1.5"><Truck size={15} className="text-ouro-400" />Frete grátis acima de R$ {TENANT.freteGratisAcima}</span>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 justify-center">
            <img src="/brand/emblema.png" alt="Tigela de açaí do Sítio Nova Canaã" className="w-full max-w-md mix-blend-lighten" />
          </div>
        </div>
      </section>

      <main className="px-4 sm:px-6 lg:px-12">
        {/* Cupom */}
        <section className="-mt-6 relative">
          <button
            onClick={() => {
              navigator.clipboard?.writeText("CANAA10");
              setCopiado(true);
              toast("Cupom CANAA10 copiado");
              setTimeout(() => setCopiado(false), 2000);
            }}
            className="w-full text-left bg-white border border-ouro-300 rounded-2xl p-4 shadow-sm flex items-center justify-between hover:border-acai-600 hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-ouro-100 flex items-center justify-center text-ouro-700 shrink-0">
                <Tag size={22} />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-tinta">Cupom: CANAA10</span>
                  <span className="text-[10px] font-bold bg-acai-700 text-white px-2 py-0.5 rounded-full">10% OFF</span>
                </div>
                <p className="text-xs text-cinza mt-0.5">Na sua primeira compra de frutas e polpas. Toque para copiar.</p>
              </div>
            </div>
            <span className="flex items-center gap-1 text-xs font-bold text-acai-700 px-3 py-1.5 rounded-lg bg-acai-50">
              {copiado ? <><Check size={14} /> Copiado</> : "Copiar"}
            </span>
          </button>
        </section>

        {/* Categorias */}
        <section className="mt-10">
          <Secao titulo="Do nosso sítio" subtitulo="Tudo produzido e colhido na Nova Canaã" href="/produtos/" acao="Ver produtos" />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {CATEGORIAS.map((c) => (
              <Link
                key={c.nome}
                href={`/produtos/?categoria=${encodeURIComponent(c.nome)}`}
                className="bg-white p-4 rounded-2xl border border-linha flex flex-col items-center text-center card-hover-effect group"
              >
                <div className="w-12 h-12 rounded-xl bg-acai-50 group-hover:bg-noite text-acai-700 group-hover:text-ouro-400 flex items-center justify-center mb-2 transition-colors">
                  <IconeCategoria categoria={c.nome} />
                </div>
                <span className="text-sm font-bold text-tinta group-hover:text-acai-700">{c.nome}</span>
                <span className="text-xs text-cinza mt-0.5">{c.descricao}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Vitrine */}
        <section className="mt-10">
          <Secao titulo="Pra pedir hoje" subtitulo={`Produtos disponíveis para entrega ${TENANT.prazoEntrega}`} href="/produtos/" acao="Catálogo completo" />
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-3">
            {FILTROS.map((f) => (
              <button
                key={f}
                onClick={() => setFiltro(f)}
                className={clsx(
                  "px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all",
                  filtro === f ? "bg-noite text-ouro-400 shadow-sm" : "bg-white text-cinza border border-linha hover:text-acai-700"
                )}
              >
                {f}
              </button>
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {vitrine.map((p) => (
              <ProdutoCard key={p.id} produto={p} onAdd={() => toast(`${p.nome} na sacola`)} />
            ))}
          </div>
        </section>

        {/* Gado */}
        <section className="mt-12">
          <div className="rounded-3xl bg-noite text-white p-6 sm:p-8 grid lg:grid-cols-12 gap-6 items-center overflow-hidden relative isolate">
            <FotoGado
              nome="pasto-palmeiras"
              alt=""
              sizes="100vw"
              className="absolute inset-0 -z-10 w-full h-full object-[center_40%]"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-noite via-noite/90 to-acai-950/60" />
            <div className="lg:col-span-5 relative">
              <Badge variant="noite" className="border border-ouro-500/40" icon={<Scale size={12} />}>Pesado no Agropeso</Badge>
              <h2 className="text-2xl sm:text-3xl font-black mt-3">
                Gado <span className="texto-ouro">Nelore x Zebu</span> e <span className="texto-ouro">Girolando</span>
              </h2>
              <p className="font-bold text-ouro-300 mt-3">Gado pesado e identificado na Nova Canaã.</p>
              <p className="text-sm text-white/70 mt-1.5 leading-relaxed">
                Cada animal possui identificação e pesagem registrada. Consulte os lotes disponíveis, peso médio e arrobas
                antes de negociar.
              </p>
              <div className="flex flex-wrap gap-2.5 mt-5">
                <Link href="/gado/" className="bg-ouro-400 hover:bg-ouro-500 text-noite font-bold text-sm px-4 py-2.5 rounded-xl flex items-center gap-1.5">
                  Ver lotes <ChevronRight size={16} />
                </Link>
                <a
                  href={linkWhatsApp("Olá! Tenho interesse nos lotes de gado do Sítio Nova Canaã.")}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-white/25 hover:bg-white/10 text-white font-semibold text-sm px-4 py-2.5 rounded-xl flex items-center gap-1.5"
                >
                  <MessageCircle size={16} /> Falar com o sítio
                </a>
              </div>
            </div>
            <div className="lg:col-span-7 grid sm:grid-cols-3 gap-3 relative">
              {LOTES.map((l) => (
                <Link key={l.id} href="/gado/" className="group bg-noite/70 backdrop-blur border border-white/10 rounded-2xl overflow-hidden hover:border-ouro-500/50 transition-colors">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <FotoGado
                      nome={l.foto}
                      alt={`Lote ${l.id}, ${l.raca}`}
                      sizes="(min-width: 1024px) 20vw, (min-width: 640px) 33vw, 100vw"
                      className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-2.5 top-2.5 bg-noite/80 text-ouro-400 text-[11px] font-bold px-2 py-0.5 rounded-md">Lote {l.id}</span>
                  </div>
                  <div className="p-4">
                  <p className="font-bold mt-1">{l.raca}</p>
                  <p className="text-xs text-white/60">{l.cabecas} cabeças · {l.sexo}</p>
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <p className="text-[10px] text-white/50 uppercase tracking-wider">Peso médio</p>
                    <p className="text-lg font-black">
                      {kg(l.pesoMedioKg)} <span className="text-sm text-ouro-400">{arrobas(l.pesoMedioKg)}</span>
                    </p>
                  </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Diferenciais */}
        <section className="mt-12 mb-6 grid sm:grid-cols-3 gap-3.5">
          {[
            { icon: Leaf, titulo: "Direto do produtor", texto: "Sem atravessador: você compra de quem planta e colhe." },
            { icon: Truck, titulo: `Entrega ${TENANT.prazoEntrega}`, texto: "Polpas congeladas no caminhão refrigerado do sítio." },
            { icon: MessageCircle, titulo: "Pedido pelo WhatsApp", texto: "Prefere conversar? O mesmo pedido pode ser feito pelo WhatsApp." },
          ].map(({ icon: Icon, titulo, texto }) => (
            <div key={titulo} className="bg-white rounded-2xl border border-linha p-5 flex gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-acai-50 text-acai-700 flex items-center justify-center shrink-0">
                <Icon size={22} />
              </div>
              <div>
                <h3 className="text-sm font-bold">{titulo}</h3>
                <p className="text-xs text-cinza mt-1 leading-relaxed">{texto}</p>
              </div>
            </div>
          ))}
        </section>
      </main>
    </div>
  );
}
