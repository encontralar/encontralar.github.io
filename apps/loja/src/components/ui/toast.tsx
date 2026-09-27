"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";

let mostrar: (texto: string) => void = () => {};

export function toast(texto: string) {
  mostrar(texto);
}

export function Toaster() {
  const [texto, setTexto] = useState<string | null>(null);
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    mostrar = (novo) => {
      setTexto(novo);
      clearTimeout(t);
      t = setTimeout(() => setTexto(null), 2400);
    };
    return () => clearTimeout(t);
  }, []);
  return (
    <div
      className={`fixed left-1/2 -translate-x-1/2 bottom-24 md:bottom-8 z-[60] transition-all duration-200 ${
        texto ? "opacity-100 translate-y-0" : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <div className="flex items-center gap-2 bg-noite text-white text-sm font-semibold px-4 py-3 rounded-xl shadow-xl border border-ouro-500/40">
        <CheckCircle2 size={18} className="text-ouro-400" />
        {texto}
      </div>
    </div>
  );
}
