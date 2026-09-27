# ChronoKairo AgroFlow (`chronokairo/agroflow`)

SaaS vertical multi-tenant para o agronegócio: venda e distribuição da produção (frutas, açaí, castanha) e gestão de gado (pesagem, procedência, etiquetagem e frigorífico).

**Tenant #1:** [Sítio Fazenda Nova Canaã](./tenants/sitio-fazenda-nova-canaa/README.md) (CAD Brasília).

---

## Estrutura

| Diretório | Projeto | Stack | Origem |
| :--- | :--- | :--- | :--- |
| `apps/comercial` | **Comercial** (ex-Didática Açaí) — pedidos, catálogo, fornecedores, entregas, rastreamento, pagamento e bot WhatsApp | React 19 + Vite; Express + WhatsApp Cloud API | `chronokairo/research` → `chronokairo/e-commerce` |
| `apps/agropeso-java` | **Agropeso** — gestão de frigorífico: animais, procedências, marcas, pesagem por balança serial, etiquetas Zebra, romaneios | Java + JavaFX, PostgreSQL, JasperReports, RXTX | `rlv-projects/agropeso_java` (deletado) |
| `apps/agro-erp` | **Agro (ERP Kattegat)** — app Flutter de pesagem e lotes (`adapters/mobile`) e desktop Java Mafrico (`adapters/desktop`), em arquitetura hexagonal | Flutter/Dart + SQLite; Java | `kattegatcorp/erp` (`modules/agro`, ex-`apps/agp`) |
| `tenants/` | Cadastro dos tenants (endereço, produtos, sistemas usados) | Markdown | — |

## Governança

Decisões de arquitetura em [`docs/ADR_LOG.md`](./docs/ADR_LOG.md).
