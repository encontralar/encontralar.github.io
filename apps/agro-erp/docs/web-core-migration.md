# Fundação web e migração do núcleo Agro

## Objetivo e limite

Esta fundação substitui o acoplamento do domínio Agro às aplicações legadas por TypeScript puro nas camadas `domain`, `application` e `ports`. Ela não porta SQLite, drivers, mocks, sincronização, cache offline, telas, relatórios ou código mobile/desktop.

Todas as entidades pertencem obrigatoriamente a um `tenantId`. Consultas recebem o tenant explicitamente e os casos de uso derivam o tenant do `AgroActor`; clientes não podem escolher outro tenant no payload.

## Modelo web inicial

- `Property`: unidade produtiva, cadastro e área opcional.
- `Animal`: animal identificado e vinculado a uma propriedade.
- `Input`: insumo global do tenant ou vinculado a uma propriedade.
- `Operation`: ocorrência rural em uma propriedade, com animais, usos de insumos e movimentos de estoque relacionados.
- `Cost`: custo de propriedade, opcionalmente ligado a uma operação e a um lançamento financeiro.

Valores monetários usam centavos inteiros seguros e código ISO de três letras. Quantidades e áreas são números finitos não negativos; consumo e peso devem ser positivos. Datas são `Date` válidas.

## Limites e integrações

Financeiro e Estoque continuam módulos independentes. O Agro armazena somente IDs opacos:

- `Cost.financialEntryId` aponta para um lançamento do Financeiro;
- `Input.inventoryItemId` aponta para um item do Estoque;
- `Operation.inventoryMovementIds` aponta para movimentos do Estoque.

Não há import de modelos concretos desses módulos. `AgroExternalReferences` permite validar que o ID existe no mesmo tenant. Se um comando trouxer uma referência externa sem uma implementação desse port, o comando deve falhar; não deve aceitar referência sem validação.

Os repositórios sempre usam `(tenantId, id)` para leitura e `listByTenant(tenantId)` para listagem. Um adapter futuro deve aplicar a mesma restrição na persistência e nunca procurar apenas pelo ID.

## Especificação da importação do legado

A importação é um processo de implantação, não uma funcionalidade offline. Nenhum arquivo SQLite deve ser aberto por este núcleo. Um extrator descartável e externo ao módulo deve ler a fonte em modo somente leitura e produzir JSON ou CSV versionado, acompanhado de checksum e identificação da origem.

### Entrada normalizada

Cada registro deve conter `sourceKey`, número da linha de origem e os campos do comando correspondente. O manifesto deve informar `source`, versão do formato, checksum, instante de extração, tenant de destino e operador. IDs web devem ser previamente atribuídos e o mapa `entity/sourceKey -> id` deve ser preservado para repetibilidade e auditoria.

Regras de normalização:

1. remover espaços externos, mas preservar o valor original no artefato de origem;
2. converter datas com fuso explicitamente declarado para instantes válidos;
3. converter dinheiro para centavos inteiros e peso/área para unidades documentadas;
4. não usar zero, vazio ou `null` como ID; ausência deve continuar ausente;
5. resolver chaves estrangeiras pelo mapa de IDs, nunca por nome;
6. rejeitar duplicidade de `sourceKey`, ID web ou identificador de animal dentro do tenant;
7. exigir um mapeamento explícito de lote legado para propriedade; lote não é sinônimo de propriedade;
8. manter referências externas vazias até que IDs válidos do Financeiro/Estoque sejam reconciliados.

### Mapeamento conhecido

| Legado | Destino | Regra |
|---|---|---|
| `animais.id` | mapa de origem do `Animal` | Não reutilizar sem namespace; gerar ID web estável. |
| `animais.numero` | `Animal.identifier` | Obrigatório e único por tenant conforme política do adapter. |
| `animais.peso` | `Animal.weightKg` | Aceitar apenas valor positivo; é o peso atual conhecido. |
| `animais.lote_id` | `Animal.propertyId` | Somente por tabela de reconciliação lote-propriedade aprovada. |
| `animais.data` | `Animal.createdAt`/operação | Converter com fuso documentado; não inventar histórico. |
| `lotes` | reconciliação | Não há entidade `Lot` nesta fundação; emitir inconsistência sem mapeamento. |
| `usuarios` | fora do Agro | Identidades e memberships pertencem ao núcleo SaaS. |

Pesagens históricas que não possam ser representadas sem perda não devem ser condensadas silenciosamente. Registrar a ocorrência no relatório e manter a linha de origem para uma migração posterior do modelo de pesagem.

### Fluxo obrigatório

1. Extrair e congelar a origem; calcular checksum.
2. Normalizar e gerar o mapa de IDs sem persistir no Agro.
3. Executar dry-run, com `imported` igual a zero, e gerar relatório.
4. Corrigir todas as inconsistências de severidade `error`; warnings exigem aceite registrado.
5. Importar na ordem `Property`, `Input`, `Animal`, `Operation`, `Cost`, usando `AgroUseCases`.
6. Persistir o relatório final por `LegacyImportReportSink` e comparar contagens com a origem.
7. Reexecutar a consulta por tenant e reconciliar IDs e totais. O artefato original permanece imutável.

O runner de migração deve fornecer transação no adapter ou importar para uma área temporária e promover atomicamente. Os ports atuais não prometem transação; portanto, um runner não pode alegar atomicidade sem que sua infraestrutura a implemente. Falha parcial deve ser marcada e nunca tratada automaticamente como sucesso.

## Relatório de inconsistências

O contrato `LegacyImportReport` registra tenant, origem, período, modo dry-run, contagens por entidade e issues estruturadas. Cada issue inclui severidade, código, entidade, mensagem e, quando disponíveis, `sourceKey`, linha e campo.

Códigos mínimos recomendados:

- `REQUIRED_FIELD_MISSING`: campo obrigatório ausente;
- `INVALID_VALUE`: data, dinheiro, peso, área ou quantidade inválida;
- `DUPLICATE_SOURCE_KEY`: chave repetida no artefato;
- `DUPLICATE_TARGET_ID`: dois registros destinados ao mesmo ID;
- `REFERENCE_NOT_FOUND`: referência Agro não resolvida;
- `EXTERNAL_REFERENCE_NOT_FOUND`: ID do Financeiro/Estoque inválido para o tenant;
- `LOT_PROPERTY_MAPPING_MISSING`: lote sem propriedade aprovada;
- `TENANT_MISMATCH`: dado ou referência ligado a outro tenant;
- `UNSUPPORTED_LEGACY_DATA`: dado sem representação fiel, incluindo histórico de pesagem;
- `PARTIAL_IMPORT`: persistência interrompida após alguma gravação.

Exemplo abreviado:

```json
{
  "tenantId": "tenant-01",
  "source": "agropeso-export-2025-01",
  "dryRun": true,
  "imported": { "property": 0, "animal": 0, "input": 0, "operation": 0, "cost": 0 },
  "skipped": { "property": 0, "animal": 1, "input": 0, "operation": 0, "cost": 0 },
  "issues": [{
    "severity": "error",
    "code": "LOT_PROPERTY_MAPPING_MISSING",
    "entity": "animal",
    "sourceKey": "animal:42",
    "row": 43,
    "field": "lote_id",
    "message": "O lote 7 não possui propriedade de destino aprovada."
  }]
}
```

## Critérios de aceite da migração

- nenhuma entidade persistida sem `tenantId` ou fora do tenant do ator;
- nenhuma referência Agro órfã e nenhuma referência externa aceita sem validação;
- contagens por tipo reconciliadas entre origem, importados e ignorados;
- todo registro ignorado possui issue com chave/linha rastreável;
- dry-run não grava entidades e informa zero em todas as contagens `imported`;
- datas, unidades, moeda e política de arredondamento registradas no manifesto;
- reexecução usa o mesmo mapa de IDs e não produz duplicatas;
- dados não representáveis permanecem no artefato e aparecem no relatório.

## Evolução posterior

Adapters HTTP/banco, autorização detalhada, entidade de lote, histórico de pesagens, idempotência transacional e projeções de relatório são extensões futuras. Elas devem depender destes ports ou ampliá-los deliberadamente; não devem trazer SQLite, sync ou comportamento offline para o domínio.
