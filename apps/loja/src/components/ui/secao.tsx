import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Secao({
  titulo,
  subtitulo,
  href,
  acao = "Ver tudo",
  icone,
}: {
  titulo: string;
  subtitulo?: string;
  href?: string;
  acao?: string;
  icone?: React.ReactNode;
}) {
  return (
    <div className="flex items-end justify-between mb-4 gap-4">
      <div>
        <h2 className="text-base sm:text-lg font-bold text-tinta flex items-center gap-2">
          {icone}
          {titulo}
        </h2>
        {subtitulo && <p className="text-xs sm:text-sm text-cinza">{subtitulo}</p>}
      </div>
      {href && (
        <Link href={href} className="text-xs sm:text-sm font-semibold text-acai-600 hover:underline flex items-center shrink-0">
          {acao} <ChevronRight size={16} />
        </Link>
      )}
    </div>
  );
}
