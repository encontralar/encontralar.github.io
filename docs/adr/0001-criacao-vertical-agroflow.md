# ADR 0001 — Criação do SaaS vertical `chronokairo/agroflow`

- **Status:** Aceito (débitos abertos)
- **Data:** 2026-09-27
- **Decisores:** Time ChronoKairo
- **Tags:** `agroflow`, `multi-tenant`, `agropeso`, `comercial`, `gado`

---

## 1. Contexto

Os projetos que atendem ao Sítio Fazenda Nova Canaã (CAD Brasília) estavam espalhados por três repositórios:

- `chronokairo/e-commerce` → `packages/didactic-acai` (vindo de `chronokairo/research/apps/prototype-didactic-acai`), com o cadastro do tenant.
- `rlv-projects/agropeso_java` — sistema de frigorífico em JavaFX.
- `kattegatcorp/erp` → `modules/agro` (ex-`apps/agp`) — app Flutter Agropeso e desktop Java Mafrico.

O tenant vende frutas, castanha e gado, e usa o Agropeso para a gestão do gado. Seguindo o modelo do `chronokairo/workmed` (SaaS multi-tenant com Tenant #1), decidiu-se criar um vertical dedicado.

## 2. Decisão

1. **Novo repositório `chronokairo/agroflow`** (GitLab, privado).
2. **Histórico preservado:** cada origem foi extraída com `git filter-repo` e mesclada com `--allow-unrelated-histories`:
   - `rlv-projects/agropeso_java` → `apps/agropeso-java/` (8 commits).
   - `kattegatcorp/erp` (`apps/agp/` + `modules/agro/`) → `apps/agro-erp/`.
   - `e-commerce` `packages/didactic-acai/` → `apps/comercial/`; `tenants/` → `tenants/`.
3. **Tenants em `tenants/<slug>/`**, no padrão do `workmed`.
4. **Remoção nas origens:** `apps/comercial` sai do `e-commerce` (absorção descartada) e o `research` passa a apontar para o `agroflow`; `modules/agro` é removido do `kattegatcorp/erp`; `rlv-projects/agropeso_java` foi deletado no GitHub (`gh repo delete rlv-projects/agropeso_java --yes`), depois de conferir que os 8 commits e a árvore estão em `apps/agropeso-java/`. A única issue (#1, testes e CI) foi recriada como chronokairo/agroflow#1.

## 3. Débitos técnicos

- [ ] **[DEB-AGROFLOW-001]** Duas implementações do Agropeso (`agropeso-java` e o desktop Java/Flutter de `agro-erp`): escolher uma como oficial.
- [ ] **[DEB-AGROFLOW-002]** Credenciais placeholder versionadas: `apps/agropeso-java/src/main/resources/database.properties` e `DatabaseConfig.java` (`db.password=senha`) e `apps/agro-erp/adapters/desktop/src/main/resources/application.properties` (`login.senha=123`). Mover para variáveis de ambiente.
- [ ] **[DEB-AGROFLOW-003]** Binários versionados em `apps/agro-erp/adapters/tools/atualizacao/` (`Frigorifico*.jar`, `RXTXcomm.jar`).
- [ ] **[DEB-AGROFLOW-004]** Multi-tenancy existe só na documentação; nenhum app isola dados por tenant.
- [ ] **[DEB-AGROFLOW-005]** Integrar as vendas de gado de `apps/comercial` à pesagem e procedência do Agropeso.
- [ ] **[DEB-AGROFLOW-006]** `apps/comercial`: lockfiles próprios, componentes locais em vez de `@chronokairo/platform/ui` e README padrão do Vite.
