// Configuração do tenant. Em produção vem de tenants/<slug>/ no AgroFlow.
export const TENANT = {
  slug: "sitio-fazenda-nova-canaa",
  nome: "Sítio Fazenda Nova Canaã",
  nomeCurto: "Nova Canaã",
  unidade: "CAD Brasília",
  endereco: "Estrada do Aeroporto, km 2",
  whatsapp: "5592900000000", // placeholder: trocar pelo número do sítio
  pix: "pix@novacanaa.com.br", // placeholder
  pedidoMinimo: 50,
  freteGratisAcima: 300,
  taxaEntrega: 15,
  prazoEntrega: "até 48h",
} as const;

export function linkWhatsApp(texto: string): string {
  return `https://wa.me/${TENANT.whatsapp}?text=${encodeURIComponent(texto)}`;
}
