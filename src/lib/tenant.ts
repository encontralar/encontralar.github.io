// Configuração da loja EncontraLar
export const TENANT = {
  slug: "encontralar",
  nome: "EncontraLar",
  nomeCurto: "EncontraLar",
  unidade: "Loja Online",
  endereco: "Encontralar · Brasil",
  whatsapp: "5511999999999", // placeholder: trocar pelo número da loja
  pix: "pix@encontralar.com.br", // placeholder
  pedidoMinimo: 0,
  freteGratisAcima: 299,
  taxaEntrega: 19,
  prazoEntrega: "até 3 dias úteis",
} as const;

export function linkWhatsApp(texto: string): string {
  return `https://wa.me/${TENANT.whatsapp}?text=${encodeURIComponent(texto)}`;
}
