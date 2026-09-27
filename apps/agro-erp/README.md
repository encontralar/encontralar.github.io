# Repositório Agropeso

Este repositório contém dois projetos principais:

## agropeso/
Aplicativo Flutter para pesagem agropecuária com integração a balanças seriais e gestão de lotes/animais.

### Funcionalidades
- Pesagem em tempo real
- Gestão de lotes e animais
- Impressão de etiquetas
- Sincronização com banco de dados

### Tecnologias
- Flutter/Dart
- SQLite
- Comunicação serial

## mafrico/
Projetos Java relacionados ao sistema Mafrico, incluindo sistemas desktop para frigoríficos e validação de dados.

### Projetos Incluídos
- **Frigorifico**: Sistema desktop Java para gestão de frigoríficos
- **VA**: Sistema de validação e auditoria
- **Mafrico 00**: Planilhas e backups
- **mafrico_flutter**: Versão Flutter (se aplicável)

### Tecnologias
- Java
- JasperReports
- PostgreSQL
- JavaFX

## Como Usar

### Agropeso (Flutter)
```bash
cd agropeso
flutter pub get
flutter run
```

### Mafrico (Java)
```bash
cd mafrico/Frigorifico
java -jar Frigorifico.jar
```

## Estrutura do Repositório
```
.
├── agropeso/     # Projeto Flutter principal
└── mafrico/      # Projetos Java relacionados
```

## Contribuição
Consulte os READMEs individuais em cada pasta para instruções específicas de desenvolvimento.
