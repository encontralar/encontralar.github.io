export type Categoria = "Eletrônicos" | "Games" | "Informática" | "Áudio" | "Casa";

export interface Produto {
  id: string;
  nome: string;
  categoria: Categoria;
  preco: number;
  unidade: string;
  /** Quantidade mínima e passo de compra, na unidade do produto. */
  passo: number;
  estoque: number;
  emoji: string;
  /** Gradiente da arte do card: [de, para]. */
  tons: [string, string];
  resumo: string;
  descricao: string;
  destaque?: boolean;
  desconto?: number;
}

export const CATEGORIAS: { nome: Categoria; descricao: string }[] = [
  { nome: "Eletrônicos", descricao: "Celulares, TVs e eletrodomésticos" },
  { nome: "Games", descricao: "Consoles, jogos e acessórios" },
  { nome: "Informática", descricao: "Notebooks, monitores e periféricos" },
  { nome: "Áudio", descricao: "Fones, caixas e microfones" },
  { nome: "Casa", descricao: "Decoração e utilidades domésticas" },
];

export const PRODUTOS: Produto[] = [
  {
    id: "ps5-slim",
    nome: "PlayStation 5 Slim",
    categoria: "Games",
    preco: 3899,
    unidade: "unidade",
    passo: 1,
    estoque: 12,
    emoji: "🎮",
    tons: ["#1A1A2E", "#16213E"],
    resumo: "Console Sony com leitor de disco e 1 TB",
    descricao:
      "PlayStation 5 Slim com unidade de disco Ultra HD Blu-ray, SSD de 1 TB, controle DualSense e suporte a jogos em 4K. Ideal para quem quer o melhor da nova geração.",
    destaque: true,
    desconto: 3499,
  },
  {
    id: "iphone-15",
    nome: "iPhone 15 128 GB",
    categoria: "Eletrônicos",
    preco: 5499,
    unidade: "unidade",
    passo: 1,
    estoque: 8,
    emoji: "📱",
    tons: ["#000000", "#1A1A1A"],
    resumo: "Apple A16 Bionic, tela 6.1\", 128 GB",
    descricao:
      "iPhone 15 com chip A16 Bionic, Super Retina XDR de 6.1\", câmera principal de 48 MP, USB-C e bateria para o dia todo. Cores: azul, preto, verde, amarelo e rosa.",
    destaque: true,
  },
  {
    id: "notebook-gamer",
    nome: "Notebook Gamer RTX 4060",
    categoria: "Informática",
    preco: 6299,
    unidade: "unidade",
    passo: 1,
    estoque: 5,
    emoji: "💻",
    tons: ["#0F0F1A", "#1E1E3A"],
    resumo: "i7-13700H · 16 GB RAM · SSD 512 GB",
    descricao:
      "Notebook gamer com Intel Core i7-13700H, NVIDIA RTX 4060, 16 GB de RAM DDR5, SSD NVMe de 512 GB e tela 15.6\" 144 Hz. Para jogar e trabalhar.",
    desconto: 5799,
  },
  {
    id: "fone-sony",
    nome: "Fone Sony WH-1000XM5",
    categoria: "Áudio",
    preco: 1499,
    unidade: "unidade",
    passo: 1,
    estoque: 25,
    emoji: "🎧",
    tons: ["#111111", "#2A2A2A"],
    resumo: "Cancelamento de ruído, 30 h de bateria",
    descricao:
      "Fone de ouvido sem fio Sony WH-1000XM5 com cancelamento de ruído líder de mercado, 30 horas de bateria, chamada clara e design confortável para viagens longas.",
    destaque: true,
  },
  {
    id: "smart-tv",
    nome: "Smart TV 55\" 4K",
    categoria: "Eletrônicos",
    preco: 2799,
    unidade: "unidade",
    passo: 1,
    estoque: 15,
    emoji: "📺",
    tons: ["#0B0B10", "#151520"],
    resumo: "LED 4K, HDR10, apps integrados",
    descricao:
      "Smart TV 55 polegadas com resolução 4K UHD, HDR10, Dolby Audio e sistema com apps de streaming (Netflix, YouTube, Prime Video). Controle por voz incluído.",
    desconto: 2499,
  },
  {
    id: "caixa-jbl",
    nome: "Caixa JBL Flip 6",
    categoria: "Áudio",
    preco: 699,
    unidade: "unidade",
    passo: 1,
    estoque: 40,
    emoji: "🔊",
    tons: ["#0B0710", "#1A101C"],
    resumo: "À prova d'água, 12 h de bateria",
    descricao:
      "Caixa de som portátil JBL Flip 6 com som potente, graves profundos, à prova d'água e poeira (IP67) e até 12 horas de reprodução sem fio.",
  },
  {
    id: "monitor-27",
    nome: "Monitor 27\" 144 Hz",
    categoria: "Informática",
    preco: 1199,
    unidade: "unidade",
    passo: 1,
    estoque: 20,
    emoji: "🖥️",
    tons: ["#0F0F1A", "#1E1E3A"],
    resumo: "IPS Full HD, 1 ms, ajustável",
    descricao:
      "Monitor 27 polegadas IPS Full HD com taxa de atualização de 144 Hz, tempo de resposta de 1 ms, suporte HDR10 e suporte ajustável em altura e inclinação.",
    desconto: 999,
  },
  {
    id: "cafeteira",
    nome: "Cafeteira Espresso",
    categoria: "Casa",
    preco: 349,
    unidade: "unidade",
    passo: 1,
    estoque: 30,
    emoji: "☕",
    tons: ["#3A1F12", "#5D4037"],
    resumo: "15 bares, vaporizador de leite",
    descricao:
      "Cafeteira espresso com bomba de 15 bares, vaporizador de leite para cappuccino, reservatório removível e desligamento automático. Preta.",
  },
  {
    id: "controle-dualsense",
    nome: "Controle DualSense",
    categoria: "Games",
    preco: 399,
    unidade: "unidade",
    passo: 1,
    estoque: 18,
    emoji: "🎮",
    tons: ["#FFFFFF", "#F3F4F6"],
    resumo: "Sem fio, feedback tátil, branco",
    descricao:
      "Controle sem fio DualSense para PlayStation 5 com feedback tátil, gatilhos adaptativos, microfone integrado e bateria recarregável. Cor branco lunar.",
  },
  {
    id: "mouse-gamer",
    nome: "Mouse Gamer RGB",
    categoria: "Informática",
    preco: 149,
    unidade: "unidade",
    passo: 1,
    estoque: 50,
    emoji: "🖱️",
    tons: ["#0B0710", "#1A101C"],
    resumo: "16.000 DPI, 7 botões programáveis",
    descricao:
      "Mouse gamer com sensor óptico de 16.000 DPI, 7 botões programáveis, iluminação RGB personalizável e design ergonômico para destros e canhotos.",
  },
  {
    id: "teclado-mecanico",
    nome: "Teclado Mecânico RGB",
    categoria: "Informática",
    preco: 299,
    unidade: "unidade",
    passo: 1,
    estoque: 35,
    emoji: "⌨️",
    tons: ["#0F0F1A", "#1E1E3A"],
    resumo: "Switch azul, iluminação RGB",
    descricao:
      "Teclado mecânico com switches azuis (clicky), iluminação RGB com 18 efeitos, anti-ghosting completo e estrutura em alumínio escovado. Layout ABNT2.",
  },
  {
    id: "smartwatch",
    nome: "Smartwatch Series 9",
    categoria: "Eletrônicos",
    preco: 2199,
    unidade: "unidade",
    passo: 1,
    estoque: 22,
    emoji: "⌚",
    tons: ["#111111", "#2A2A2A"],
    resumo: "GPS, coração, 18 h de bateria",
    descricao:
      "Smartwatch com GPS integrado, monitoramento de frequência cardíaca, sono e atividades, resistência à água e até 18 horas de bateria. Tela sempre ativa.",
  },
];

export function getProduto(id: string): Produto | undefined {
  return PRODUTOS.find((p) => p.id === id);
}

export function buscarProdutos(termo: string, categoria?: Categoria | "Todos"): Produto[] {
  const t = termo.trim().toLowerCase();
  return PRODUTOS.filter(
    (p) =>
      (!categoria || categoria === "Todos" || p.categoria === categoria) &&
      (!t || p.nome.toLowerCase().includes(t) || p.categoria.toLowerCase().includes(t))
  );
}
