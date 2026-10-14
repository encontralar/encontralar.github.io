"use client";

import { useSyncExternalStore } from "react";

// Store mínima persistida em localStorage (protótipo sem backend).
export function criarStore<T>(chave: string, inicial: T) {
  let valor: T = inicial;
  let carregado = false;
  const ouvintes = new Set<() => void>();

  function carregar() {
    if (carregado || typeof window === "undefined") return;
    carregado = true;
    try {
      const salvo = window.localStorage.getItem(chave);
      if (salvo) valor = JSON.parse(salvo) as T;
    } catch {
      /* ignora dados corrompidos */
    }
  }

  function get(): T {
    carregar();
    return valor;
  }

  function set(novo: T | ((atual: T) => T)) {
    carregar();
    valor = typeof novo === "function" ? (novo as (atual: T) => T)(valor) : novo;
    window.localStorage.setItem(chave, JSON.stringify(valor));
    ouvintes.forEach((o) => o());
  }

  function subscribe(ouvinte: () => void) {
    ouvintes.add(ouvinte);
    return () => ouvintes.delete(ouvinte);
  }

  function use(): T {
    return useSyncExternalStore(subscribe, get, () => inicial);
  }

  return { get, set, use };
}
