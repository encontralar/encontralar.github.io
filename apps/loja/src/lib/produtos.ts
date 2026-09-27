export type Categoria = "Açaí" | "Cacau" | "Polpas" | "Frutas" | "Castanhas" | "Gado";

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
  safra: string;
  destaque?: boolean;
  sobConsulta?: boolean;
}

export const CATEGORIAS: { nome: Categoria; emoji: string; descricao: string }[] = [
  { nome: "Açaí", emoji: "🫐", descricao: "Polpa batida no dia" },
  { nome: "Cacau", emoji: "🍫", descricao: "Amêndoa e cacauí" },
  { nome: "Polpas", emoji: "🥤", descricao: "Congeladas, 1 kg" },
  { nome: "Frutas", emoji: "🥭", descricao: "In natura, da colheita" },
  { nome: "Castanhas", emoji: "🌰", descricao: "Castanha-do-amazonas" },
  { nome: "Gado", emoji: "🐂", descricao: "Nelore x Zebu e Girolando" },
];

export const PRODUTOS: Produto[] = [
  {
    id: "acai-polpa",
    nome: "Polpa de Açaí Grosso",
    categoria: "Açaí",
    preco: 15,
    unidade: "kg",
    passo: 1,
    estoque: 420,
    emoji: "🫐",
    tons: ["#3B0142", "#7E0CA8"],
    resumo: "Batido no dia, sem água adicionada",
    descricao:
      "Açaí colhido no sítio e batido no mesmo dia. Textura grossa, ideal para tigela e revenda. Entregue congelado em embalagem de 1 kg.",
    safra: "Safra ago–dez",
    destaque: true,
  },
  {
    id: "acai-balde",
    nome: "Açaí Balde 10 kg (revenda)",
    categoria: "Açaí",
    preco: 135,
    unidade: "balde",
    passo: 1,
    estoque: 38,
    emoji: "🪣",
    tons: ["#220030", "#5E0A84"],
    resumo: "Para açaiterias e sorveterias",
    descricao: "Balde de 10 kg de polpa grossa com preço de atacado. Pedido recorrente semanal disponível para revendedores.",
    safra: "Safra ago–dez",
    destaque: true,
  },
  {
    id: "cacau-amendoa",
    nome: "Cacau em Amêndoa",
    categoria: "Cacau",
    preco: 24,
    unidade: "kg",
    passo: 1,
    estoque: 180,
    emoji: "🍫",
    tons: ["#3A1F12", "#7A4424"],
    resumo: "Fermentada e seca ao sol",
    descricao: "Amêndoas de cacau fermentadas e secas no terreiro do sítio. Boas para chocolate artesanal e nibs.",
    safra: "Ano todo",
    destaque: true,
  },
  {
    id: "cacaui",
    nome: "Cacauí",
    categoria: "Cacau",
    preco: 20,
    unidade: "kg",
    passo: 1,
    estoque: 40,
    emoji: "🌿",
    tons: ["#2F3A12", "#6C7A24"],
    resumo: "O cacau nativo da Amazônia",
    descricao: "Fruto do cacauí, parente nativo do cacau, com polpa perfumada. Produção pequena: pergunte a disponibilidade.",
    safra: "Jan–abr",
  },
  {
    id: "cupuacu-polpa",
    nome: "Polpa de Cupuaçu",
    categoria: "Polpas",
    preco: 22.3,
    unidade: "kg",
    passo: 1,
    estoque: 160,
    emoji: "🥥",
    tons: ["#6B4A1E", "#C9A15B"],
    resumo: "Para sucos, cremes e doces",
    descricao: "Polpa de cupuaçu extraída no sítio e congelada. Sabor intenso, perfeita para creme, sorvete e bombom.",
    safra: "Jan–mai",
    destaque: true,
  },
  {
    id: "tucuma",
    nome: "Tucumã",
    categoria: "Frutas",
    preco: 18,
    unidade: "kg",
    passo: 1,
    estoque: 18,
    emoji: "🟠",
    tons: ["#9A4A00", "#EF8A1A"],
    resumo: "Para o X-caboquinho",
    descricao: "Tucumã selecionado, vendido inteiro ou descascado sob encomenda.",
    safra: "Fev–jun",
  },
  {
    id: "mari",
    nome: "Mari",
    categoria: "Frutas",
    preco: 12,
    unidade: "kg",
    passo: 1,
    estoque: 55,
    emoji: "🟡",
    tons: ["#8A6A00", "#E6C22E"],
    resumo: "Fruta regional da época",
    descricao: "Mari fresco, colhido na época. Consumo cozido, do jeito tradicional.",
    safra: "Jan–mar",
  },
  {
    id: "manga",
    nome: "Manga",
    categoria: "Frutas",
    preco: 60,
    unidade: "caixa 20 kg",
    passo: 1,
    estoque: 35,
    emoji: "🥭",
    tons: ["#B45309", "#FBCF48"],
    resumo: "Caixa de 20 kg",
    descricao: "Manga colhida no ponto, em caixa de 20 kg. Boa para feira, suco e polpa.",
    safra: "Set–dez",
  },
  {
    id: "jaca",
    nome: "Jaca",
    categoria: "Frutas",
    preco: 15,
    unidade: "unidade",
    passo: 1,
    estoque: 28,
    emoji: "🍈",
    tons: ["#5B6B12", "#B8C23A"],
    resumo: "Mole ou dura, escolha no pedido",
    descricao: "Jaca inteira, de 6 a 12 kg. Diga no pedido se prefere mole ou dura.",
    safra: "Dez–abr",
  },
  {
    id: "limao",
    nome: "Limão",
    categoria: "Frutas",
    preco: 45,
    unidade: "saco 20 kg",
    passo: 1,
    estoque: 50,
    emoji: "🍋",
    tons: ["#2D6A4F", "#8CC152"],
    resumo: "Saco de 20 kg",
    descricao: "Limão verde e suculento, em saco de 20 kg para restaurante, bar e feira.",
    safra: "Ano todo",
  },
  {
    id: "castanha",
    nome: "Castanha-do-amazonas",
    categoria: "Castanhas",
    preco: 23,
    unidade: "kg",
    passo: 1,
    estoque: 310,
    emoji: "🌰",
    tons: ["#4A2C17", "#9C6B3E"],
    resumo: "Com casca, selecionada",
    descricao: "Castanha selecionada e seca. Disponível com casca; descascada sob encomenda.",
    safra: "Jan–abr",
    destaque: true,
  },
  {
    id: "gado-nelore",
    nome: "Gado Nelore x Zebu",
    categoria: "Gado",
    preco: 310,
    unidade: "arroba",
    passo: 1,
    estoque: 12,
    emoji: "🐂",
    tons: ["#0B0710", "#4C0763"],
    resumo: "Lotes pesados na balança do sítio",
    descricao:
      "Nelore mestiço com Zebu, criado a pasto. Todo animal é pesado no Agropeso, com brinco, peso e arrobas registrados. Venda por lote, negociada com o sítio.",
    safra: "Lotes disponíveis",
    sobConsulta: true,
  },
  {
    id: "gado-girolando",
    nome: "Gado Girolando",
    categoria: "Gado",
    preco: 5600,
    unidade: "cabeça",
    passo: 1,
    estoque: 8,
    emoji: "🐄",
    tons: ["#0B0710", "#5E0A84"],
    resumo: "Aptidão leiteira",
    descricao: "Girolando para leite, com histórico de pesagem no Agropeso. Venda por cabeça ou por lote, negociada com o sítio.",
    safra: "Lotes disponíveis",
    sobConsulta: true,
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
