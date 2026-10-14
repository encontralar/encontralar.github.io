export function brl(valor: number): string {
  return valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

export function kg(valor: number, casas = 0): string {
  return `${valor.toLocaleString("pt-BR", { maximumFractionDigits: casas, minimumFractionDigits: casas })} kg`;
}

export const ARROBA_KG = 30; // arroba de peso vivo

export function arrobas(pesoKg: number): string {
  return `${(pesoKg / ARROBA_KG).toLocaleString("pt-BR", { maximumFractionDigits: 1, minimumFractionDigits: 1 })} @`;
}

/** "180 litros", "35 caixas", "18 kg": pluraliza só a primeira palavra da unidade. */
export function qtdUnidade(qtd: number, unidade: string) {
  const [primeira, ...resto] = unidade.split(" ");
  const plural = qtd > 1 && primeira !== "kg" ? `${primeira}s` : primeira;
  return [qtd, plural, ...resto].join(" ");
}
