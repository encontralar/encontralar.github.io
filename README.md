# Sítio Fazenda Nova Canaã

Loja e painel do sítio (açaí, cacau, frutas e gado) + gestão de curral e frigorífico: venda e distribuição da produção e gestão de gado (pesagem, procedência, etiquetagem).

**Cliente:** [Sítio Fazenda Nova Canaã](./tenants/sitio-fazenda-nova-canaa/README.md) (CAD Brasília).

---

## Estrutura

| Diretório | Projeto | Stack | Origem |
| :--- | :--- | :--- | :--- |
| `./` (raiz) | **Loja** — loja do sítio + painel do produtor ([doc](./docs/loja.md)) | Next.js 16 + Tailwind | `apps/loja` (movido pra raiz) |
| `packages/` | Pacotes compartilhados (tenant, ui, lib) | — | — |
| `apps/comercial` | **Comercial** (ex-Didática Açaí) — pedidos, catálogo, fornecedores, entregas, rastreamento, pagamento e bot WhatsApp | React 19 + Vite; Express + WhatsApp Cloud API | `chronokairo/research` → `chronokairo/e-commerce` |
| `apps/agropeso-java` | **Agropeso** — gestão de frigorífico: animais, procedências, marcas, pesagem por balança serial, etiquetas Zebra, romaneios | Java + JavaFX, PostgreSQL, JasperReports, RXTX | `rlv-projects/agropeso_java` (deletado) |
| `apps/agro-erp` | **Agro (ERP Kattegat)** — app Flutter de pesagem e lotes (`adapters/mobile`) e desktop Java Mafrico (`adapters/desktop`), em arquitetura hexagonal | Flutter/Dart + SQLite; Java | `kattegatcorp/erp` (`modules/agro`, ex-`apps/agp`) |
| `tenants/` | Dados do cliente (endereço, produtos, sistemas usados) | Markdown | — |

## Governança

Decisões de arquitetura em [`docs/ADR_LOG.md`](./docs/ADR_LOG.md).
