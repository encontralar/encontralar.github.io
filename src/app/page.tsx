"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, MapPin, Truck, ShoppingCart, MessageCircle, ChevronRight } from "lucide-react";
import clsx from "clsx";
import { PRODUTOS, CATEGORIAS, type Categoria } from "@/lib/produtos";
import { ProdutoCard } from "@/components/ui/produto-card";
import { Secao } from "@/components/ui/secao";
import { Badge } from "@/components/ui/badge";
import { toast } from "@/components/ui/toast";
import { IconeCategoria } from "@/components/ui/icone-produto";
import { TENANT } from "@/lib/tenant";

const FILTROS: (string | Categoria)[] = ["Todos", ...CATEGORIAS.map((c) => c.nome)];

export default function Home() {
  const router = useRouter();
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState<typeof FILTROS[number]>("Todos");
  const [copiado, setCopiado] = useState(false);

  const vitrine = PRODUTOS.filter(
    (p) => (filtro === "Todos" || p.categoria === filtro) && p.nome.toLowerCase().includes(busca.toLowerCase())
  );

  return (
    <div className="pb-4">
      {/* Hero */}
      <section className="relative overflow-hidden bg-noite text-white px-4 sm:px-6 lg:px-12 pt-10 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(60%_80%_at_85%_40%,rgba(126,12,168,0.45),transparent_70%)] pointer-events-none" />
        <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <Badge variant="noite" className="!bg-acai-900 border border-acai-700 uppercase tracking-wider inline-block mb-4" icon={<Search size={12} />}>
              EncontraLar — Loja
            </Badge>
            <h1 className="mt-4 text-3xl sm:text-4xl xl:text-5xl font-black leading-[1.08] text-balance">
              Encontre o que procura <br className="hidden sm:block" />
              <span className="texto-ouro font-marca">entrega rápido, preço justo.</span>
            </h1>
            <p className="text-sm lg:text-base text-white/70 mt-4 max-w-xl leading-relaxed">
              Produtos selecionados, estoque real e entrega em até {TENANT.prazoEntrega}. Frete grátis acima de R$ {TENANT.freteGratisAcima}.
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
                placeholder="Busque produtos, marcas, categorias…"
                className="w-full bg-white text-tinta text-sm font-medium pl-11 pr-28 py-4 rounded-2xl shadow-lg focus:outline-none focus:ring-2 focus:ring-ouro-400"
              />
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-cinza" size={20} />
              <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-acai-700 hover:bg-acai-600 text-white text-sm font-bold px-5 py-3 rounded-xl shadow-lg">
                Buscar
              </button>
            </form>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-6 text-xs text-white/70">
              <span className="flex items-center gap-1.5"><MapPin size={15} className="text-ouro-400" />{TENANT.endereco}</span>
              <span className="flex items-center gap-1.5"><Truck size={15} className="text-ouro-400" />Frete grátis acima de R$ {TENANT.freteGratisAcima}</span>
            </div>
          </div>

          <div className="hidden lg:flex lg:col-span-5 justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-ouro-400/20 rounded-full blur-[60px] animate-pulse" />
              <div className="relative w-full h-64 rounded-3xl bg-white/10 backdrop-blur-md border border-white/10 overflow-hidden flex items-center justify-center">
                <ShoppingCart size={48} className="text-acai-200" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="px-4 sm:px-6 lg:px-12">
        {/* Cupom */}
        <section className="-mt-8 relative">
          <button
            onClick={() => {
              navigator.clipboard?.writeText("LAR10");
              setCopiado(true);
              toast("Cupom LAR10 copiado");
              setTimeout(() => setCopiado(false), 2000);
            }}
            className="w-full text-left bg-white border border-ouro-300 rounded-2xl p-4 shadow-sm flex items-center justify-between hover:border-acai-600 hover:shadow-md transition-all group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-ouro-100 flex items-center justify-center text-ouro-700 shrink-0">
                <ShoppingCart size={22} className="text-noite" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-tinta">Cupom: LAR10</span>
                  <span className="text-[10px] font-bold bg-acai-700 text-white px-2 py-0.5 rounded-full">10% OFF</span>
                </div>
                <p className="text-xs text-cinza mt-0.5">Na sua primeira compra. Toque para copiar.</p>
              </div>
            </div>
            <span className={clsx("flex items-center gap-1 text-xs font-bold px-3 py-1.5 rounded-lg", copiado ? "bg-mata-100 text-mata" : "bg-acai-50 text-acai-700")}>
              {copiado ? <><ChevronRight size={14} /> Copiado</> : "Copiar"}
            </span>
          </button>
        </section>

        {/* Categorias */}
        <section className="mt-12">
          <Secao titulo="Categorias" subtitulo="Navegue por tipo de produto" href="/produtos/" acao="Ver todos" />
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
        <section className="mt-12">
          <Secao titulo="Mais procurados" subtitulo={`Produtos disponíveis para entrega ${TENANT.prazoEntrega}`} href="/produtos/" acao="Catálogo completo" />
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
              <ProdutoCard key={p.id} produto={p} onAdd={() => toast(`${p.nome} adicionado ao carrinho`)} />
            ))}
          </div>
        </section>

        {/* Diferenciais */}
        <section className="mt-12 mb-8 grid sm:grid-cols-3 gap-3.5">
          {[
            { icon: Truck, titulo: "Entrega rápida", texto: `Receba em ${TENANT.prazoEntrega}.` },
            { icon: MapPin, titulo: "Frete grátis", texto: `Acima de R$ ${TENANT.freteGratisAcima}.` },
            { icon: MessageCircle, titulo: "Suporte WhatsApp", texto: "Converse com a loja antes de comprar." },
          ].map(({ icon: Icon, titulo, texto }) => (
            <div key={titulo} className="bg-white rounded-2xl border border-linha p-5 flex gap-3.5">
              <div className="w-11 h-11 rounded-xl bg-acai-50 text-acai-700 flex items-center justify-center shrink-0">
                <Icon size={22} strokeWidth={2} />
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
