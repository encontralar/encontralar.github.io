import clsx from "clsx";
import { fotoGado } from "@/lib/gado";

/** Foto do pasto com srcset (800px / original) e carregamento preguiçoso. */
export function FotoGado({
  nome,
  alt,
  sizes = "(min-width: 1024px) 33vw, 100vw",
  prioridade,
  className,
}: {
  nome: string;
  alt: string;
  sizes?: string;
  prioridade?: boolean;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={fotoGado(nome, "sm")}
      srcSet={`${fotoGado(nome, "sm")} 800w, ${fotoGado(nome, "lg")} 1280w`}
      sizes={sizes}
      alt={alt}
      loading={prioridade ? "eager" : "lazy"}
      decoding="async"
      className={clsx("object-cover", className)}
    />
  );
}
