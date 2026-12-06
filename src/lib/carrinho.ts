"use client";

import { criarStore } from "./store";
import { getProduto, type Produto } from "./produtos";
import { TENANT } from "./tenant";

export type Carrinho = Record<string, number>;

export const carrinhoStore = criarStore<Carrinho>("encontralar:carrinho", {});

export function adicionar(id: string, qtd = 1) {
  carrinhoStore.set((c) => ({ ...c, [id]: (c[id] ?? 0) + qtd }));
}

export function alterar(id: string, qtd: number) {
  carrinhoStore.set((c) => {
    const novo = { ...c };
    if (qtd <= 0) delete novo[id];
    else novo[id] = qtd;
    return novo;
  });
}

export function limpar() {
  carrinhoStore.set({});
}

export interface Linha {
  produto: Produto;
  qtd: number;
  total: number;
}

export function linhas(c: Carrinho): Linha[] {
  return Object.entries(c).flatMap(([id, qtd]) => {
    const produto = getProduto(id);
    return produto ? [{ produto, qtd, total: produto.preco * qtd }] : [];
  });
}

export function resumo(c: Carrinho, cupom?: string) {
  const itens = linhas(c);
  const subtotal = itens.reduce((s, l) => s + l.total, 0);
  const desconto = cupom?.toUpperCase() === "LAR10" ? subtotal * 0.1 : 0;
  const frete = subtotal === 0 || subtotal >= TENANT.freteGratisAcima ? 0 : TENANT.taxaEntrega;
  return {
    itens,
    quantidade: itens.reduce((s, l) => s + l.qtd, 0),
    subtotal,
    desconto,
    frete,
    total: subtotal - desconto + frete,
  };
}
