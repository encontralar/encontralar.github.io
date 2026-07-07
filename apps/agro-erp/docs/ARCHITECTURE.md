# Arquitetura do Sistema

## Visão Geral
O Agropeso é um sistema de pesagem agropecuária desenvolvido em Flutter com componentes Java para funcionalidades específicas.

## Componentes Principais

### Aplicativo Principal (Flutter)
- **Frontend**: Interface mobile/desktop responsiva
- **Backend Local**: SQLite para dados offline
- **Integração**: Comunicação serial com balanças

### Subsistemas Java
- **Frigorifico**: Sistema desktop para gestão de frigoríficos
- **VA**: Sistema auxiliar para validação e auditoria

## Arquitetura de Dados

### Banco de Dados Local
- **SQLite**: Dados de pesagens, animais, lotes
- **Estrutura**:
  - Tabela `animais`: id, numero, peso, lote_id, data
  - Tabela `lotes`: id, nome, data_criacao
  - Tabela `usuarios`: id, login, senha_hash

### Comunicação Serial
- **Protocolo**: RS-232
- **Drivers**: RXTXcomm.jar para comunicação
- **Balanças**: Suporte a múltiplos modelos

## Padrões de Design

### MVC (Model-View-Controller)
- **Models**: Representam entidades de dados
- **Views**: Interfaces de usuário
- **Controllers**: Lógica de negócio e comunicação

### Provider Pattern
- Gerenciamento de estado reativo
- Injeção de dependências
- Separação de responsabilidades

## Segurança
- **Autenticação**: Login com hash de senha
- **Armazenamento Seguro**: Flutter Secure Storage
- **Validação**: Input sanitization e validação de dados

## Escalabilidade
- **Modularidade**: Componentes independentes
- **Extensibilidade**: Fácil adição de novos recursos
- **Manutenibilidade**: Código bem estruturado e documentado