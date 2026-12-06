import { Apple, Gamepad2, Laptop, Headphones, Home, Leaf, type LucideIcon } from "lucide-react";
import type { Categoria } from "@/lib/produtos";

const POR_PRODUTO: Record<string, LucideIcon> = {
  "ps5-slim": Gamepad2,
  "iphone-15": Apple,
  "notebook-gamer": Laptop,
  "fone-sony": Headphones,
  "smart-tv": Apple,
  "caixa-jbl": Headphones,
  "monitor-27": Laptop,
  "cafeteira": Home,
  "controle-dualsense": Gamepad2,
  "mouse-gamer": Laptop,
  "teclado-mecanico": Laptop,
  "smartwatch": Apple,
};

const POR_CATEGORIA: Record<Categoria, LucideIcon> = {
  "Eletrônicos": Apple,
  Games: Gamepad2,
  "Informática": Laptop,
  Áudio: Headphones,
  Casa: Home,
};

export function IconeProduto({ id, size = 20, className }: { id: string; size?: number; className?: string }) {
  const Icon = POR_PRODUTO[id] ?? Leaf;
  return <Icon size={size} className={className} strokeWidth={1.6} />;
}

export function IconeCategoria({ categoria, size = 22, className }: { categoria: Categoria; size?: number; className?: string }) {
  const Icon = POR_CATEGORIA[categoria];
  return <Icon size={size} className={className} strokeWidth={1.8} />;
}
