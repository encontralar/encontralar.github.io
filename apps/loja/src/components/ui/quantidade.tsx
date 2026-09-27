import { Minus, Plus } from "lucide-react";

export function Quantidade({
  valor,
  onChange,
  unidade,
  min = 0,
}: {
  valor: number;
  onChange: (v: number) => void;
  unidade?: string;
  min?: number;
}) {
  return (
    <div className="inline-flex items-center rounded-xl border border-linha bg-white">
      <button
        onClick={() => onChange(Math.max(min, valor - 1))}
        className="w-9 h-9 flex items-center justify-center text-acai-700 hover:bg-acai-50 rounded-l-xl"
        aria-label="Diminuir"
      >
        <Minus size={16} />
      </button>
      <span className="min-w-12 px-1 text-center text-sm font-bold tabular-nums">
        {valor}
        {unidade && <span className="text-[10px] font-semibold text-cinza ml-0.5">{unidade}</span>}
      </span>
      <button
        onClick={() => onChange(valor + 1)}
        className="w-9 h-9 flex items-center justify-center text-acai-700 hover:bg-acai-50 rounded-r-xl"
        aria-label="Aumentar"
      >
        <Plus size={16} />
      </button>
    </div>
  );
}
