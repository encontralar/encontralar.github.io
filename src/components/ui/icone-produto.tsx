import { Grape, IceCreamBowl, Bean, Sprout, CupSoda, Cherry, Citrus, Apple, TreePalm, Nut, Beef, Milk, Leaf, type LucideIcon } from "lucide-react";
import type { Categoria } from "@/lib/produtos";
import type { Raca } from "@/lib/gado";

const POR_PRODUTO: Record<string, LucideIcon> = {
  "acai-polpa": Grape,
  "acai-balde": IceCreamBowl,
  "cacau-amendoa": Bean,
  cacaui: Sprout,
  "cupuacu-polpa": CupSoda,
  tucuma: Cherry,
  mari: Leaf,
  manga: Apple,
  jaca: TreePalm,
  limao: Citrus,
  castanha: Nut,
  "leite-litro": Milk,
  "leite-galao": Milk,
};

const POR_CATEGORIA: Record<Categoria, LucideIcon> = {
  "Açaí & Polpas": Grape,
  "Cacau & Castanhas": Bean,
  Frutas: Apple,
  Leite: Milk,
};

export function IconeProduto({ id, size = 20, className }: { id: string; size?: number; className?: string }) {
  const Icon = POR_PRODUTO[id] ?? Leaf;
  return <Icon size={size} className={className} strokeWidth={1.6} />;
}

export function IconeCategoria({ categoria, size = 22, className }: { categoria: Categoria; size?: number; className?: string }) {
  const Icon = POR_CATEGORIA[categoria];
  return <Icon size={size} className={className} strokeWidth={1.8} />;
}

export function IconeRaca({ raca, size = 22, className }: { raca: Raca; size?: number; className?: string }) {
  const Icon = raca === "Girolando" ? Milk : Beef;
  return <Icon size={size} className={className} strokeWidth={1.6} />;
}
