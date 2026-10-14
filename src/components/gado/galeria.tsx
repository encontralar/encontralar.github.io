"use client";

import { useCallback, useEffect, useState } from "react";
import clsx from "clsx";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALERIA } from "@/lib/gado";
import { FotoGado } from "./foto-gado";

export function GaleriaGado() {
  const [aberta, setAberta] = useState<number | null>(null);
  const mover = useCallback(
    (d: number) => setAberta((i) => (i === null ? i : (i + d + GALERIA.length) % GALERIA.length)),
    []
  );

  useEffect(() => {
    if (aberta === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setAberta(null);
      if (e.key === "ArrowRight") mover(1);
      if (e.key === "ArrowLeft") mover(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [aberta, mover]);

  const atual = aberta === null ? null : GALERIA[aberta];

  return (
    <>
      <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[160px] sm:auto-rows-[200px] gap-3">
        {GALERIA.map((g, i) => (
          <button
            key={g.foto}
            onClick={() => setAberta(i)}
            className={clsx(
              "group relative overflow-hidden rounded-2xl bg-noite-800",
              i === 0 && "col-span-2 row-span-2",
              i === 3 && "row-span-2"
            )}
          >
            <FotoGado
              nome={g.foto}
              alt={g.legenda}
              sizes={i === 0 ? "(min-width: 768px) 50vw, 100vw" : "(min-width: 768px) 25vw, 50vw"}
              className="absolute inset-0 w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-noite/80 via-noite/0 to-noite/0 opacity-90" />
            <span className="absolute left-3 bottom-3 right-10 text-left text-xs sm:text-sm font-semibold text-white">{g.legenda}</span>
            <Expand size={16} className="absolute right-3 bottom-3 text-ouro-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        ))}
      </div>

      {atual && aberta !== null && (
        <div
          className="fixed inset-0 z-50 bg-noite/95 backdrop-blur-sm flex flex-col"
          role="dialog"
          aria-modal="true"
          aria-label={atual.legenda}
          onClick={() => setAberta(null)}
        >
          <div className="flex items-center justify-between px-4 sm:px-8 py-4 text-white">
            <span className="text-sm">
              <span className="font-bold text-ouro-400">{aberta + 1}</span>
              <span className="text-white/50"> / {GALERIA.length}</span>
              <span className="ml-3 font-semibold">{atual.legenda}</span>
            </span>
            <button aria-label="Fechar" className="p-2 rounded-xl hover:bg-white/10">
              <X size={22} />
            </button>
          </div>
          <div className="relative flex-1 flex items-center justify-center px-4 sm:px-20 pb-8">
            <span className="contents" onClick={(e) => e.stopPropagation()}>
              <FotoGado
                key={atual.foto}
                nome={atual.foto}
                alt={atual.legenda}
                sizes="100vw"
                prioridade
                className="max-h-[calc(100vh-7rem)] max-w-full w-auto h-auto rounded-xl shadow-2xl object-contain"
              />
            </span>
            {(
              [
                [-1, ChevronLeft, "left-2 sm:left-6", "Anterior"],
                [1, ChevronRight, "right-2 sm:right-6", "Próxima"],
              ] as const
            ).map(([d, Icon, pos, label]) => (
              <button
                key={label}
                aria-label={label}
                onClick={(e) => {
                  e.stopPropagation();
                  mover(d);
                }}
                className={clsx("absolute top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white/10 hover:bg-ouro-400 hover:text-noite text-white flex items-center justify-center transition-colors", pos)}
              >
                <Icon size={22} />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
