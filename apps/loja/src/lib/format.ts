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
