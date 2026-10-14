// Espelha o que o Agropeso (apps/agropeso-java) registra na pesagem.
export type Raca = "Nelore x Zebu" | "Girolando";

export interface Lote {
  id: string;
  raca: Raca;
  sexo: "Machos" | "Fêmeas" | "Misto";
  cabecas: number;
  pesoMedioKg: number;
  idade: string;
  pasto: string;
  ultimaPesagem: string;
  /** Nome base da foto em public/gado (sem sufixo -sm/-lg). */
  foto: string;
}

/** Valor de referência por raça; o preço final é negociado com o sítio. */
export const REFERENCIA: Record<Raca, { preco: number; unidade: "arroba" | "cabeça" }> = {
  "Nelore x Zebu": { preco: 310, unidade: "arroba" },
  Girolando: { preco: 5600, unidade: "cabeça" },
};

export const LOTES: Lote[] = [
  { id: "L-11", raca: "Nelore x Zebu", sexo: "Machos", cabecas: 12, pesoMedioKg: 468, idade: "24–30 meses", pasto: "Pasto 3", ultimaPesagem: "25/09", foto: "lote-l11-nelore" },
  { id: "L-12", raca: "Girolando", sexo: "Fêmeas", cabecas: 8, pesoMedioKg: 402, idade: "18–24 meses", pasto: "Pasto 1", ultimaPesagem: "27/09", foto: "lote-l12-girolando" },
  { id: "L-13", raca: "Nelore x Zebu", sexo: "Misto", cabecas: 14, pesoMedioKg: 431, idade: "20–26 meses", pasto: "Pasto 4", ultimaPesagem: "20/09", foto: "lote-l13-misto" },
];

/** Fotos reais do pasto da Nova Canaã (public/gado). */
export const GALERIA: { foto: string; legenda: string }[] = [
  { foto: "pasto-palmeiras", legenda: "Pasto aberto entre as palmeiras" },
  { foto: "nelore-pasto", legenda: "Nelore x Zebu no pasto 3" },
  { foto: "acaizal", legenda: "Criação à sombra do açaizal" },
  { foto: "curral", legenda: "Curral e manejo" },
  { foto: "nelore-branco", legenda: "Nelore mestiço" },
  { foto: "bezerros", legenda: "Novilhas e bezerros" },
  { foto: "zebu-cinza", legenda: "Zebu no pasto 4" },
  { foto: "girolando-cerca", legenda: "Girolando no piquete" },
];

export const fotoGado = (nome: string, tam: "sm" | "lg" = "sm") => `/gado/${nome}-${tam}.webp`;

export interface Pesagem {
  hora: string;
  brinco: string;
  lote: string;
  raca: Raca;
  pesoKg: number;
}

export const PESAGENS_HOJE: Pesagem[] = [
  { hora: "07:12", brinco: "NC-0141", lote: "L-12", raca: "Girolando", pesoKg: 412.5 },
  { hora: "07:19", brinco: "NC-0142", lote: "L-12", raca: "Girolando", pesoKg: 388.0 },
  { hora: "07:26", brinco: "NC-0143", lote: "L-12", raca: "Girolando", pesoKg: 405.5 },
  { hora: "07:34", brinco: "NC-0144", lote: "L-12", raca: "Girolando", pesoKg: 397.0 },
];
