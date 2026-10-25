# ADR 0002 — Correções de segurança: atualização do driver PostgreSQL

- **Status:** Aceito
- **Data:** 2026-10-25
- **Decisores:** Manutenção novacanaa (revisão de segurança diária)
- **Tags:** `segurança`, `dependências`, `postgresql`, `agro-erp`, `mafrico`

---

## 1. Contexto

A revisão de segurança diária automatizada do repositório `rlv-projects/novacanaa` (detalhes na issue de segurança [#1](https://github.com/rlv-projects/novacanaa/issues/1)) identificou uma vulnerabilidade de severidade **CRITICAL**:

- **`org.postgresql:postgresql@42.5.1`**, declarado em `apps/agro-erp/adapters/desktop/pom.xml` (adaptador desktop Java "Mafrico").

A versão 42.5.1 do driver JDBC oficial do PostgreSQL (pgjdbc) é afetada por CVEs conhecidos, entre elas:

| CVE | Severidade | Descrição | Corrigida em |
| :--- | :--- | :--- | :--- |
| CVE-2024-1597 | CRITICAL (CVSS 9.8) | Injeção de SQL em `PreparedStatement` quando a conexão usa `preferQueryMode=simple`: um atacante que controle um valor de placeholder pode injetar SQL arbitrário | 42.5.4 / 42.6.1 / 42.7.2 |
| CVE-2025-49114 | Alta | Expansão de entidades XML (DoS "billion laughs") no processamento de `SQLXML` | 42.7.4 |
| CVE-2025-49115 | Alta | Variante de injeção de SQL decorrente de correção incompleta do CVE-2024-1597 | 42.7.5 |

Levantamento dos demais manifestos Java do repositório:

- `apps/agropeso-java/pom.xml` já usa `postgresql.version=42.7.7` (versão segura).
- O adaptador Android/Flutter (`apps/agro-erp/adapters/mobile/android/`) não declara o driver PostgreSQL.
- O uso do driver no adaptador desktop é JDBC padrão (`DriverManager`, `PreparedStatement`), sem APIs específicas do pgjdbc.

## 2. Decisão

1. Atualizar `org.postgresql:postgresql` de `42.5.1` para **`42.7.7`** em `apps/agro-erp/adapters/desktop/pom.xml`:
   - Atende ao mínimo exigido pela revisão (42.5.5+) e elimina também CVE-2025-49114 e CVE-2025-49115, que permaneceriam em qualquer versão da linha 42.5.x.
   - Alinha o adaptador desktop à mesma versão já adotada em `apps/agropeso-java`, reduzindo a divergência de dependências entre as bases Java do monorepo.
2. Nenhuma alteração de código-fonte é necessária: a linha 42.7.x mantém compatibilidade com Java 8 (base do adaptador) e o uso é JDBC padrão.

## 3. Consequências

**Positivas:**

- A vulnerabilidade CRITICAL deixa de ser reportada pela revisão diária; o manifesto passa a resolver todas as CVEs conhecidas do pgjdbc até 42.7.7.
- As duas bases Java do repositório passam a compartilhar a mesma versão do driver, simplificando auditorias e atualizações futuras.

**Negativas / riscos:**

- O salto de linha minor (42.5 → 42.7) pode alterar comportamentos internos do driver (parsing de URLs, mapeamento de tipos). Risco avaliado como baixo para o uso atual (JDBC básico), a confirmar em smoke test do adaptador.
- Binários legados versionados em `apps/agro-erp/adapters/tools/atualizacao/` (ver DEB-AGROFLOW-003) continuam embutindo versões antigas do driver até serem reconstruídos e redistribuídos.

**Ações de acompanhamento:**

- [ ] Reconstruir e redistribuir os binários do adaptador desktop com o driver atualizado.
- [ ] Manter o monitoramento da revisão diária para novas CVEs do pgjdbc (versões superiores a 42.7.7).
