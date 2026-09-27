"use client";

import { useState } from "react";
import Link from "next/link";
import clsx from "clsx";
import { ChevronLeft, QrCode, FileText, Banknote, CheckCircle2, Copy, MapPin, User, CalendarDays } from "lucide-react";
import { carrinhoStore, resumo, limpar } from "@/lib/carrinho";
import { criarPedido, type Pagamento, type Pedido } from "@/lib/pedidos";
import { brl } from "@/lib/format";
import { TENANT } from "@/lib/tenant";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/toast";
import { QrIlustrativo } from "@/components/ui/qr-ilustrativo";

const PAGAMENTOS: { id: Pagamento; icon: typeof QrCode; detalhe: string }[] = [
  { id: "Pix", icon: QrCode, detalhe: "Aprovação na hora" },
  { id: "Boleto", icon: FileText, detalhe: "Para empresas, 7 dias" },
  { id: "Na entrega", icon: Banknote, detalhe: "Dinheiro ou cartão" },
];

function proximosDias() {
  const nomes = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
  return Array.from({ length: 5 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() + i + 1);
    return { chave: d.toISOString().slice(0, 10), dia: nomes[d.getDay()], num: d.getDate(), domingo: d.getDay() === 0 };
  }).filter((d) => !d.domingo);
}

const campo = "w-full bg-creme border border-linha rounded-xl px-3.5 py-3 text-sm focus:outline-none focus:border-acai-600 focus:ring-2 focus:ring-acai-100";

export default function Checkout() {
  const carrinho = carrinhoStore.use();
  const [cupom, setCupom] = useState("");
  const r = resumo(carrinho, cupom);
  const dias = proximosDias();
  const [dia, setDia] = useState(dias[0]?.chave);
  const [turno, setTurno] = useState<"Manhã" | "Tarde">("Manhã");
  const [pagamento, setPagamento] = useState<Pagamento>("Pix");
  const [nome, setNome] = useState("Açaiteria Ponto Roxo");
  const [telefone, setTelefone] = useState("(92) 99999-4411");
  const [endereco, setEndereco] = useState("Rua das Palmeiras, 120");
  const [bairro, setBairro] = useState("Centro");
  const [feito, setFeito] = useState<Pedido | null>(null);

  if (feito) {
    return (
      <main className="px-4 py-10 max-w-lg mx-auto w-full">
        <div className="bg-white rounded-3xl border border-linha p-6 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-mata-100 text-mata flex items-center justify-center">
            <CheckCircle2 size={36} />
          </div>
          <h1 className="text-2xl font-black mt-4">Pedido #{feito.numero} recebido!</h1>
          <p className="text-sm text-cinza mt-1">O sítio já está separando. Você recebe as atualizações pelo WhatsApp.</p>

          {feito.pagamento === "Pix" && (
            <div className="mt-6 bg-creme rounded-2xl p-5">
              <p className="text-sm font-bold">Pague {brl(feito.total)} com Pix</p>
              <QrIlustrativo semente={feito.numero} className="w-40 h-40 mx-auto mt-3 rounded-xl shadow-sm" />
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(TENANT.pix);
                  toast("Chave Pix copiada");
                }}
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-bold text-acai-700"
              >
                <Copy size={15} /> Copiar código Pix
              </button>
            </div>
          )}
          <div className="mt-6 grid gap-2">
            <Link href="/pedidos/" className="bg-noite text-ouro-400 font-bold text-sm px-5 py-3 rounded-xl">Acompanhar pedido</Link>
            <Link href="/" className="text-sm font-semibold text-acai-700 py-2">Voltar ao início</Link>
          </div>
        </div>
      </main>
    );
  }

  if (r.itens.length === 0) {
    return (
      <main className="px-4 py-20 text-center">
        <p className="text-sm text-cinza">Sua sacola está vazia.</p>
        <Link href="/produtos/" className="inline-flex mt-4 bg-noite text-ouro-400 font-bold text-sm px-5 py-3 rounded-xl">Ver produtos</Link>
      </main>
    );
  }

  return (
    <main className="px-4 sm:px-6 lg:px-12 py-6 pb-10">
      <Link href="/carrinho/" className="flex items-center gap-1 text-sm font-semibold text-cinza hover:text-acai-700 mb-4">
        <ChevronLeft size={18} /> Sacola
      </Link>
      <h1 className="text-2xl font-black mb-5">Finalizar pedido</h1>

      <div className="grid lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-8 space-y-4">
          <section className="bg-white rounded-2xl border border-linha p-5">
            <h2 className="text-sm font-bold flex items-center gap-2 mb-4"><User size={17} className="text-acai-600" /> Seus dados</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <label className="text-xs font-semibold text-cinza space-y-1.5">Nome ou empresa<input className={campo} value={nome} onChange={(e) => setNome(e.target.value)} /></label>
              <label className="text-xs font-semibold text-cinza space-y-1.5">WhatsApp<input className={campo} value={telefone} onChange={(e) => setTelefone(e.target.value)} /></label>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-linha p-5">
            <h2 className="text-sm font-bold flex items-center gap-2 mb-4"><MapPin size={17} className="text-acai-600" /> Entrega</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              <label className="sm:col-span-2 text-xs font-semibold text-cinza space-y-1.5">Endereço<input className={campo} value={endereco} onChange={(e) => setEndereco(e.target.value)} /></label>
              <label className="text-xs font-semibold text-cinza space-y-1.5">Bairro<input className={campo} value={bairro} onChange={(e) => setBairro(e.target.value)} /></label>
            </div>
            <h3 className="text-xs font-semibold text-cinza mt-5 mb-2 flex items-center gap-1.5"><CalendarDays size={15} /> Dia e turno</h3>
            <div className="flex gap-2 overflow-x-auto no-scrollbar">
              {dias.map((d) => (
                <button
                  key={d.chave}
                  onClick={() => setDia(d.chave)}
                  className={clsx(
                    "w-16 shrink-0 rounded-xl border py-2 text-center transition-all",
                    dia === d.chave ? "bg-noite border-noite text-white" : "bg-white border-linha text-tinta hover:border-acai-200"
                  )}
                >
                  <span className={clsx("block text-[11px] uppercase font-semibold", dia === d.chave ? "text-ouro-400" : "text-cinza")}>{d.dia}</span>
                  <span className="block text-lg font-black">{d.num}</span>
                </button>
              ))}
              <div className="flex gap-2 ml-2">
                {(["Manhã", "Tarde"] as const).map((t) => (
                  <button
                    key={t}
                    onClick={() => setTurno(t)}
                    className={clsx(
                      "px-4 rounded-xl border text-sm font-semibold",
                      turno === t ? "bg-acai-700 border-acai-700 text-white" : "bg-white border-linha text-cinza"
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white rounded-2xl border border-linha p-5">
            <h2 className="text-sm font-bold mb-4">Pagamento</h2>
            <div className="grid sm:grid-cols-3 gap-2.5">
              {PAGAMENTOS.map(({ id, icon: Icon, detalhe }) => (
                <button
                  key={id}
                  onClick={() => setPagamento(id)}
                  className={clsx(
                    "text-left rounded-xl border p-3.5 transition-all",
                    pagamento === id ? "border-acai-600 bg-acai-50 ring-2 ring-acai-100" : "border-linha hover:border-acai-200"
                  )}
                >
                  <Icon size={20} className={pagamento === id ? "text-acai-700" : "text-cinza"} />
                  <p className="text-sm font-bold mt-2">{id}</p>
                  <p className="text-xs text-cinza">{detalhe}</p>
                </button>
              ))}
            </div>
          </section>
        </div>

        <aside className="lg:col-span-4 bg-white rounded-2xl border border-linha p-5 lg:sticky lg:top-20">
          <h2 className="font-bold mb-3">Seu pedido</h2>
          <ul className="space-y-2 text-sm">
            {r.itens.map(({ produto, qtd, total }) => (
              <li key={produto.id} className="flex justify-between gap-3">
                <span className="text-cinza">{qtd}× {produto.nome}</span>
                <span className="shrink-0">{brl(total)}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex gap-2">
            <input className={campo} placeholder="Cupom (ex.: CANAA10)" value={cupom} onChange={(e) => setCupom(e.target.value)} />
          </div>
          <dl className="space-y-2 text-sm mt-4 pt-4 border-t border-linha">
            <div className="flex justify-between"><dt className="text-cinza">Subtotal</dt><dd>{brl(r.subtotal)}</dd></div>
            {r.desconto > 0 && <div className="flex justify-between text-mata font-semibold"><dt>Cupom CANAA10</dt><dd>− {brl(r.desconto)}</dd></div>}
            <div className="flex justify-between"><dt className="text-cinza">Entrega</dt><dd>{r.frete ? brl(r.frete) : <span className="text-mata font-bold">Grátis</span>}</dd></div>
          </dl>
          <div className="flex justify-between font-black text-lg mt-4 pt-4 border-t border-linha">
            <span>Total</span><span className="text-acai-800">{brl(r.total)}</span>
          </div>
          <Button
            variant="gold"
            size="lg"
            fullWidth
            className="mt-4"
            onClick={() => {
              const pedido = criarPedido({
                cliente: nome,
                bairro,
                itens: r.itens.map((l) => `${l.produto.nome} × ${l.qtd}`).join(", "),
                total: r.total,
                canal: "Loja",
                pagamento,
              });
              limpar();
              setFeito(pedido);
              window.scrollTo({ top: 0 });
            }}
          >
            Confirmar pedido · {brl(r.total)}
          </Button>
          <p className="text-[11px] text-cinza text-center mt-2">Pedido mínimo {brl(TENANT.pedidoMinimo)}</p>
        </aside>
      </div>
    </main>
  );
}
