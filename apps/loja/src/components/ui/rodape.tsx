import { MapPin, Clock, Truck } from "lucide-react";
import { TENANT } from "@/lib/tenant";
import { FolhasMarca } from "./produto-arte";

export function Rodape() {
  return (
    <footer className="bg-noite text-white/70 px-4 sm:px-6 lg:px-12 pt-10 pb-28 md:pb-10 mt-auto">
      <div className="grid gap-8 md:grid-cols-3 items-start">
        <div>
          <span className="block text-[10px] font-bold tracking-[0.32em] text-acai-600 uppercase">Sítio Fazenda</span>
          <span className="block font-marca font-black text-3xl text-ouro-400">{TENANT.nomeCurto}</span>
          <FolhasMarca className="w-10 mt-2" />
        </div>
        <ul className="space-y-2 text-sm">
          <li className="flex items-center gap-2"><MapPin size={16} className="text-ouro-500" />{TENANT.endereco} · {TENANT.unidade}</li>
          <li className="flex items-center gap-2"><Truck size={16} className="text-ouro-500" />Entrega {TENANT.prazoEntrega} · grátis acima de R$ {TENANT.freteGratisAcima}</li>
          <li className="flex items-center gap-2"><Clock size={16} className="text-ouro-500" />Pedidos de seg. a sáb., 6h às 18h</li>
        </ul>
        <p className="text-xs text-white/40 md:text-right">
          Protótipo · preços e pedidos ilustrativos
          <br />
          Plataforma <span className="text-white/60 font-semibold">AgroFlow</span> by{" "}
          <span className="text-white/60 font-semibold">Chronokairo</span>
          <br />
          AgroFlow — gestão e vendas para produtores rurais
        </p>
      </div>
    </footer>
  );
}
