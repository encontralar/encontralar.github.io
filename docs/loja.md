# Loja do cliente (Next.js) — na raiz do repo

Loja do cliente final + painel do produtor, com o tema do cliente **Sítio Fazenda Nova Canaã**.
O design system (tokens, AppBar, BottomNav, cards, checkout) foi adaptado do Encontralar
(`e-commerce/packages/marketplace`). A paleta vem do logo do sítio: preto, açaí e dourado.

> Protótipo: sem backend. Carrinho e pedidos ficam no `localStorage` e os dados do catálogo e do gado
> estão em `src/lib/`. O número de WhatsApp e a chave Pix em `src/lib/tenant.ts` são placeholders.

## Rodar

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # export estático em out/
```

## Telas

| Rota | Tela |
|---|---|
| `/` | Início: hero, cupom, categorias, vitrine e destaque do gado |
| `/produtos/` | Catálogo com busca e filtro por categoria |
| `/produto/?id=` | Detalhe, quantidade e compra |
| `/carrinho/` | Sacola com barra de frete grátis |
| `/checkout/` | Dados, entrega (dia e turno), pagamento (Pix, boleto ou na entrega) e cupom |
| `/pedidos/` | Acompanhamento do pedido por etapa |
| `/gado/` | Lotes pesados no Agropeso e simulação de proposta |
| `/painel/` | Visão do produtor: KPIs, pedidos (avançar etapa), estoque e pesagens |

Cupom de demonstração: `CANAA10`.
