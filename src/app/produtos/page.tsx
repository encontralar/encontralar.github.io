"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, SlidersHorizontal } from "lucide-react";
import clsx from "clsx";
import { buscarProdutos, CATEGORIAS, type Categoria } from "@/lib/produtos";
import { ProdutoCard } from "@/components/ui/produto-card";
import { toast } from "@/components/ui/toast";

function Catalogo() {
  const params = useSearchParams();
  const [busca, setBusca] = useState(params.get("q") ?? "");
  const [categoria, setCategoria] = useState<Categoria | "Todos">((params.get("categoria") as Categoria) || "Todos");
  const lista = buscarProdutos(busca, categoria);

  return (
    <main className="px-4 sm:px-6 lg:px-12 py-6">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
        <div>
          <h1 className="text-2xl font-black">Produtos do sítio</h1>
          <p className="text-sm text-cinza">{lista.length} {lista.length === 1 ? "produto" : "produtos"} disponíveis</p>
        </div>
        <div className="relative w-full md:w-96">
          <input
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            placeholder="Buscar no catálogo"
            className="w-full bg-white border border-linha text-sm pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:border-acai-600 focus:ring-2 focus:ring-acai-100"
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-cinza" size={18} />
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-4">
        <SlidersHorizontal size={18} className="text-cinza shrink-0" />
        {(["Todos", ...CATEGORIAS.map((c) => c.nome)] as const).map((c) => (
          <button
            key={c}
            onClick={() => setCategoria(c)}
            className={clsx(
              "px-4 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-all",
              categoria === c ? "bg-noite text-ouro-400" : "bg-white text-cinza border border-linha hover:text-acai-700"
            )}
          >
            {c}
          </button>
        ))}
      </div>

      {lista.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-2xl border border-dashed border-acai-200">
          <Search size={32} className="mx-auto text-acai-200" />
          <p className="text-sm text-cinza mt-2">Nada encontrado para “{busca}”.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
          {lista.map((p) => (
            <ProdutoCard key={p.id} produto={p} onAdd={() => toast(`${p.nome} na sacola`)} />
          ))}
        </div>
      )}
    </main>
  );
}

export default function Page() {
  return (
    <Suspense>
      <Catalogo />
    </Suspense>
  );
}
