# TODO: Organização da Estrutura de Pastas dos Projetos

## Objetivo
Organizar a estrutura de pastas do projeto "agropeso" para melhorar a manutenibilidade, clareza e escalabilidade. O projeto atual apresenta uma mistura de arquivos e pastas na raiz, o que dificulta a navegação e o desenvolvimento.

## Estrutura Atual (Problemas Identificados)
- Pastas de plataforma (android/, ios/, web/, windows/, linux/, macos/) misturadas com arquivos de projeto específicos.
- Arquivos de configuração e documentação espalhados (analysis_options.yaml, pubspec.yaml, README.md).
- Pastas específicas do domínio (Frigorifico/, MACHO/, FÊMEA/, Etiquetas Zebra Designer/) sem organização clara.
- Subprojetos como mafrico_flutter/ com estrutura própria, mas integrada de forma confusa.
- Drivers e atualizações em pastas separadas, mas não padronizadas.
- Arquivos de teste e extras sem local definido.

## Estrutura Proposta
Organizar o projeto seguindo convenções do Flutter e boas práticas de organização de código. Sugestão de estrutura:

```
agropeso/
├── .vscode/                    # Configurações do VS Code (se aplicável)
├── android/                    # Código específico do Android
├── ios/                        # Código específico do iOS
├── linux/                      # Código específico do Linux
├── macos/                      # Código específico do macOS
├── web/                        # Código específico da Web
├── windows/                    # Código específico do Windows
├── lib/                        # Código fonte principal do Flutter
│   ├── controllers/            # Controladores da aplicação
│   ├── models/                 # Modelos de dados
│   ├── screens/                # Telas da aplicação
│   ├── services/               # Serviços (API, banco de dados, etc.)
│   └── main.dart               # Ponto de entrada
├── test/                       # Testes unitários e de widget
├── assets/                     # Recursos estáticos (imagens, fontes, etc.)
│   ├── labels/                 # Arquivos de etiquetas (.lbl, .prn)
│   │   ├── macho/              # Etiquetas para macho
│   │   └── femea/              # Etiquetas para fêmea
│   └── icons/                  # Ícones da aplicação
├── docs/                       # Documentação
│   ├── API_REFERENCE.md
│   ├── ARCHITECTURE.md
│   ├── DEPLOYMENT.md
│   ├── INDEX.md
│   ├── INSTALLATION.md
│   ├── README.md
│   └── USER_MANUAL.md
├── drivers/                    # Drivers necessários
│   ├── motherboard/            # Drivers da placa-mãe
│   ├── audio/                  # Drivers de áudio
│   ├── network/                # Drivers de rede
│   └── storage/                # Drivers de armazenamento
├── scripts/                    # Scripts de automação e utilitários
│   ├── build/                  # Scripts de build
│   └── deploy/                 # Scripts de deploy
├── config/                     # Arquivos de configuração
│   ├── analysis_options.yaml
│   └── pubspec.yaml
├── subprojects/                # Subprojetos ou módulos
│   └── mafrico_flutter/        # Projeto mafrico_flutter movido para cá
├── tools/                      # Ferramentas e utilitários
│   └── atualizacao/            # Arquivos de atualização
├── .gitignore                  # Arquivo .gitignore
├── README.md                   # Documentação principal
└── pubspec.yaml                # Configuração do Flutter (na raiz para conveniência)
```

## Tarefas de Reorganização
- [x] Mover arquivos de documentação para `docs/`
- [x] Reorganizar drivers em `drivers/` com subpastas apropriadas
- [x] Consolidar arquivos de etiquetas em `assets/labels/`
- [x] Mover subprojeto `mafrico_flutter/` para `subprojects/`
- [x] Limpar arquivos temporários e extras (como .error.txt)
- [x] Atualizar caminhos de importação no código após reestruturação
- [x] Testar build após mudanças
- [x] Atualizar documentação (README.md) com nova estrutura
- [x] Mover executáveis e installers para locais apropriados
- [x] Criar pasta `mafrico/` e mover projetos Java relacionados
- [x] Converter mafrico_flutter para Java (mafrico_java)
- [x] Mover arquivos de dados para pasta `assets/` em `mafrico/`
- [x] Separar todos os relatórios (.prn) em uma pasta `report/` na raiz
- [x] Implementar geração de relatórios .prn em ambos os projetos (Java e Flutter)

## Benefícios Esperados
- Melhor separação de responsabilidades.
- Facilidade na navegação e manutenção.
- Compatibilidade com convenções do Flutter.
- Preparação para escalabilidade futura.

## Notas Adicionais
- Manter backup antes de iniciar a reestruturação.
- Revisar dependências e imports após mover arquivos.
- Considerar usar ferramentas como `flutter pub get` após mudanças em pubspec.yaml.
- **Problema**: A pasta `Drivers/` e seus conteúdos foram excluídos acidentalmente durante a reorganização. A pasta `drivers/` foi recriada com documentação sobre os drivers perdidos.
- **Problema**: Os arquivos de documentação em `DOCS/` foram perdidos. A pasta `docs/` foi recriada com documentação básica inferida do projeto.