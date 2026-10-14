"use client";

import { criarStore } from "./store";

export const ETAPAS = ["Recebido", "Separando", "Saiu para entrega", "Entregue"] as const;
export type Etapa = (typeof ETAPAS)[number];
export type Canal = "Loja" | "WhatsApp";
export type Pagamento = "Pix" | "Boleto" | "Na entrega";

export interface Pedido {
  numero: number;
  cliente: string;
  bairro: string;
  itens: string;
  total: number;
  canal: Canal;
  pagamento: Pagamento;
  etapa: Etapa;
  data: string;
}

const INICIAIS: Pedido[] = [
  { numero: 1043, cliente: "Açaiteria Ponto Roxo", bairro: "Centro", itens: "Açaí Balde 10 kg × 8", total: 1080, canal: "WhatsApp", pagamento: "Pix", etapa: "Saiu para entrega", data: "Hoje, 08:10" },
  { numero: 1042, cliente: "Mercadinho do Aeroporto", bairro: "Estrada do Aeroporto, km 5", itens: "Limão × 5, Manga × 3", total: 405, canal: "Loja", pagamento: "Na entrega", etapa: "Separando", data: "Hoje, 07:45" },
  { numero: 1041, cliente: "Sorveteria Tropical", bairro: "Bairro Novo", itens: "Polpa de Cupuaçu × 40, Tucumã × 10", total: 1072, canal: "WhatsApp", pagamento: "Boleto", etapa: "Entregue", data: "Ontem, 15:20" },
  { numero: 1040, cliente: "Casa do Chocolate", bairro: "Centro", itens: "Cacau em Amêndoa × 30", total: 720, canal: "Loja", pagamento: "Pix", etapa: "Entregue", data: "Ontem, 10:02" },
];

export const pedidosStore = criarStore<Pedido[]>("novacanaa:pedidos", INICIAIS);

export function criarPedido(p: Omit<Pedido, "numero" | "etapa" | "data">): Pedido {
  const atual = pedidosStore.get();
  const novo: Pedido = {
    ...p,
    numero: Math.max(...atual.map((x) => x.numero)) + 1,
    etapa: "Recebido",
    data: `Hoje, ${new Date().toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" })}`,
  };
  pedidosStore.set([novo, ...atual]);
  return novo;
}

export function avancar(numero: number) {
  pedidosStore.set((lista) =>
    lista.map((p) => {
      if (p.numero !== numero) return p;
      const i = ETAPAS.indexOf(p.etapa);
      return { ...p, etapa: ETAPAS[Math.min(i + 1, ETAPAS.length - 1)] };
    })
  );
}
