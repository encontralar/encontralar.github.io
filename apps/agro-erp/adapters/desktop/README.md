# Mafrico - Projetos Java

Esta pasta contém os projetos Java relacionados ao sistema Mafrico, organizados por versões.

## Estrutura Atual

```
mafrico/
├── pom.xml                          # Projeto Maven principal (versão atual)
├── src/                             # Código fonte Java
├── lib/                             # Dependências JAR
├── assets/                          # Arquivos de dados (Excel, backups)
├── versions/                        # Versões anteriores
│   ├── v1.0/                        # Frigorifico (legado)
│   └── v2.0/                        # VA (validação)
└── README.md                        # Esta documentação
```

## Versões do Sistema

### Versão Atual (Maven/JavaFX)
- **Local**: Raiz (`pom.xml`, `src/`)
- **Tecnologias**: JavaFX, SQLite, JasperReports
- **Status**: Ativo, recomendado
- **Como executar**:
  ```bash
  cd mafrico
  mvn clean compile
  mvn javafx:run
  ```

### v1.0 - Frigorifico
- **Local**: `versions/v1.0/`
- **Tipo**: Sistema desktop legado
- **Como executar**: `java -jar versions/v1.0/Frigorifico/Frigorifico.jar`

### v2.0 - VA (Validação e Auditoria)
- **Local**: `versions/v2.0/`
- **Tipo**: Sistema de validação
- **Como executar**: Scripts específicos em `versions/v2.0/VA/`

### v3.0 - Mafrico 00 (Dados)
- **Local**: `assets/`
- **Tipo**: Arquivos de dados e backups
- **Conteúdo**: Planilhas Excel, arquivos de backup

## Desenvolvimento

### Pré-requisitos
- Java 8+
- Maven 3.6+

### Build da Versão Atual
```bash
mvn clean package
```

### Dependências
- JavaFX 17
- SQLite JDBC
- JasperReports
- RXTX (comunicação serial)

## Migração entre Versões
- **v1.0 → Atual**: Conversão completa para JavaFX
- **v2.0 → Atual**: Integração de funcionalidades de validação
- **v3.0 → Atual**: Migração de dados das planilhas