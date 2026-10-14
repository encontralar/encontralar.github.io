import clsx from "clsx";
import type { Produto } from "@/lib/produtos";
import { IconeProduto } from "./icone-produto";

// Arte do produto enquanto não há fotos do sítio: gradiente da cor da fruta + folhas douradas do logo.
export function ProdutoArte({ produto, className, grande, mini }: { produto: Produto; className?: string; grande?: boolean; mini?: boolean }) {
  const [de, para] = produto.tons;
  return (
    <div
      className={clsx("relative w-full overflow-hidden flex items-center justify-center", className)}
      style={{ background: `radial-gradient(120% 90% at 30% 20%, ${para} 0%, ${de} 70%)` }}
    >
      <svg viewBox="0 0 100 100" className="absolute -right-6 -bottom-6 w-2/3 opacity-25" aria-hidden>
        <Folhas />
      </svg>
      <svg viewBox="0 0 100 100" className="absolute -left-8 -top-8 w-1/2 opacity-10 rotate-180" aria-hidden>
        <Folhas />
      </svg>
      <span
        className={clsx(
          "relative rounded-full border border-ouro-400/50 bg-black/15 backdrop-blur-[2px] flex items-center justify-center text-ouro-300 shadow-[0_8px_24px_rgba(0,0,0,0.25)]",
          grande ? "w-36 h-36" : mini ? "w-11 h-11" : "w-[4.5rem] h-[4.5rem]"
        )}
      >
        <IconeProduto id={produto.id} size={grande ? 64 : mini ? 22 : 32} />
      </span>
    </div>
  );
}

export function Folhas({ cor = "#FBCF48" }: { cor?: string }) {
  return (
    <g fill={cor}>
      <path d="M50 10 C62 30 62 52 50 70 C38 52 38 30 50 10Z" />
      <path d="M22 38 C42 40 54 54 50 72 C32 70 22 56 22 38Z" />
      <path d="M78 38 C58 40 46 54 50 72 C68 70 78 56 78 38Z" />
    </g>
  );
}

export function FolhasMarca({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 80" className={className} aria-hidden>
      <g transform="translate(0,-8)">
        <Folhas />
      </g>
    </svg>
  );
}
