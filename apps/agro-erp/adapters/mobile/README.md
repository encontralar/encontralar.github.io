# 🐄 ChronoKairo Agropeso

<div align="center">

![Flutter](https://img.shields.io/badge/Flutter-02569B?style=for-the-badge&logo=flutter&logoColor=white)
![Dart](https://img.shields.io/badge/Dart-0175C2?style=for-the-badge&logo=dart&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-07405E?style=for-the-badge&logo=sqlite&logoColor=white)

**Sistema de Pesagem Agropecuária**

*Solução completa para controle e gestão de pesagem de animais*

</div>

---

## 📋 Sobre o Projeto

O **ChronoKairo Agropeso** é um sistema de pesagem agropecuária desenvolvido em Flutter, projetado para auxiliar frigoríficos e produtores rurais no controle de pesagem de animais (bovinos, suínos, etc.). O sistema permite o registro de lotes, gestão de pesagens individuais e integração com balanças via comunicação serial.

### ✨ Principais Funcionalidades

- 🔐 **Sistema de Login Seguro** - Autenticação com proteção contra tentativas de força bruta
- ⚖️ **Pesagem em Tempo Real** - Integração com balanças via porta serial
- 📦 **Gestão de Lotes** - Criação e gerenciamento de lotes de animais
- 📊 **Cadastros Básicos** - Animais, Marcas e Procedências
- 💾 **Persistência de Dados** - Banco de dados SQLite para mobile e dados mock para desktop
- 🔒 **Armazenamento Seguro** - Credenciais protegidas com Flutter Secure Storage

---

## 🏗️ Arquitetura do Projeto

```
lib/
├── main.dart                    # Ponto de entrada da aplicação
├── controllers/
│   ├── app_controller.dart      # Controlador principal (Provider)
│   └── pesagem_controller.dart  # Controlador de pesagens
├── models/
│   ├── animal_model.dart        # Modelo de animais
│   ├── marca_model.dart         # Modelo de marcas
│   ├── pedido_model.dart        # Modelo de lotes/pedidos
│   ├── pedido_item_model.dart   # Modelo de itens de pesagem
│   ├── procedencia_model.dart   # Modelo de procedências
│   └── usuario_model.dart       # Modelo de usuários
├── screens/
│   ├── login_screen_agropeso.dart  # Tela de login
│   ├── main_screen.dart            # Tela principal
│   ├── pesagem_screen.dart         # Tela de pesagem
│   └── ...                         # Outras telas
├── services/
│   ├── database_service.dart       # Serviço de banco de dados
│   ├── serial_service.dart         # Serviço de comunicação serial
│   └── ...                         # Outros serviços
└── assets/                         # Recursos estáticos
    ├── labels/                     # Arquivos de etiquetas (.lbl, .prn)
    │   ├── macho/                  # Etiquetas para macho
    │   └── femea/                  # Etiquetas para fêmea
    └── icons/                      # Ícones da aplicação

Outras pastas importantes:
- `docs/` - Documentação completa
- `drivers/` - Drivers necessários para hardware
- `subprojects/` - Subprojetos e módulos relacionados
- `tools/` - Ferramentas e utilitários
- `config/` - Arquivos de configuração
│   ├── lotes_screen.dart           # Tela de gestão de lotes
│   ├── cadastros_screen.dart       # Tela de cadastros
│   └── config_screen.dart          # Tela de configurações
└── services/
    ├── database_service.dart    # Serviço de banco de dados
    ├── mock_data_service.dart   # Dados mock para desktop
    ├── security_service.dart    # Serviço de segurança
    └── serial_service.dart      # Comunicação serial com balança
```

---

## 🚀 Tecnologias Utilizadas

| Tecnologia | Versão | Descrição |
|------------|--------|-----------|
| **Flutter** | SDK ^3.9.0 | Framework de desenvolvimento |
| **Dart** | ^3.9.0 | Linguagem de programação |
| **Provider** | ^6.1.2 | Gerenciamento de estado |
| **SQLite (sqflite)** | ^2.3.3 | Banco de dados local |
| **Flutter Secure Storage** | ^9.2.2 | Armazenamento seguro |
| **flutter_libserialport** | ^0.6.0 | Comunicação serial |
| **intl** | ^0.19.0 | Internacionalização e formatação |
| **crypto** | ^3.0.3 | Criptografia |

---

## 📱 Plataformas Suportadas

| Plataforma | Status | Observações |
|------------|--------|-------------|
| Android | ✅ Suportado | Banco de dados SQLite completo |
| iOS | ✅ Suportado | Banco de dados SQLite completo |
| Windows | ✅ Suportado | Utiliza dados mock |
| Linux | ✅ Suportado | Utiliza dados mock |
| macOS | ✅ Suportado | Utiliza dados mock |
| Web | ⚠️ Parcial | Sem suporte a serial |

---

## 🔧 Instalação e Configuração

### Pré-requisitos

- Flutter SDK 3.9.0 ou superior
- Dart SDK 3.9.0 ou superior
- Android Studio / Xcode (para desenvolvimento mobile)
- Visual Studio (para desenvolvimento Windows)

### Passos de Instalação

1. **Clone o repositório**
   ```bash
   git clone https://github.com/seu-usuario/agropeso.git
   cd agropeso
   ```

2. **Instale as dependências**
   ```bash
   flutter pub get
   ```

3. **Execute o projeto**
   ```bash
   # Para desenvolvimento
   flutter run

   # Para build de release
   flutter build apk --release        # Android
   flutter build ios --release        # iOS
   flutter build windows --release    # Windows
   ```

---

## 🔑 Credenciais Padrão

Para o primeiro acesso ao sistema, utilize as credenciais padrão:

| Login | Senha |
|-------|-------|
| `admin` | `admin123` |

> ⚠️ **Importante:** Altere as credenciais padrão após o primeiro acesso em um ambiente de produção.

---

## 📖 Funcionalidades Detalhadas

### 🔐 Tela de Login

- Autenticação de usuários
- Opção "Manter-me logado"
- Proteção contra força bruta (bloqueio após 5 tentativas)
- Bloqueio temporário de 15 minutos
- Armazenamento seguro de credenciais

### ⚖️ Tela de Pesagem

- Seleção de lote ativo
- Visualização do peso em tempo real
- Registro de tipo de corte e sexo do animal
- Indicador de conexão com balança
- Registro automático de data/hora

### 📦 Gestão de Lotes

- Criação de novos lotes
- Associação com marca, procedência e tipo de animal
- Controle de status (Aberto/Fechado)
- Visualização de peso total e quantidade de animais
- Edição de lotes existentes

### 📊 Cadastros

- **Animais:** Cadastro de tipos de animais (Bovino, Suíno, etc.)
- **Marcas:** Cadastro de marcas/frigoríficos
- **Procedências:** Cadastro de origens dos animais

---

## 🔌 Integração com Balança

O sistema suporta integração com balanças eletrônicas via comunicação serial (RS-232/USB-Serial).

### Configurações Padrão da Porta Serial

| Parâmetro | Valor |
|-----------|-------|
| Baud Rate | 9600 |
| Data Bits | 8 |
| Stop Bits | 1 |
| Paridade | Nenhuma |

### Portas Suportadas

O sistema detecta automaticamente as portas seriais disponíveis no sistema.

---

## 🗄️ Estrutura do Banco de Dados

### Tabelas Principais

- **usuarios** - Dados dos usuários do sistema
- **animals** - Tipos de animais cadastrados
- **marcas** - Marcas/frigoríficos
- **procedencias** - Procedências/origens
- **pedidos** - Lotes de animais
- **pedido_items** - Itens de pesagem individuais

---

## 🔒 Segurança

O sistema implementa diversas camadas de segurança:

- **Armazenamento Seguro:** Credenciais armazenadas com Flutter Secure Storage
- **Proteção contra Força Bruta:** Limite de 5 tentativas de login
- **Bloqueio Temporário:** 15 minutos após exceder tentativas
- **Logs de Acesso:** Registro de todas as tentativas de login
- **Hash de Dados:** Utilização de SHA-256 para fingerprints

---

## 🛠️ Desenvolvimento

### Estrutura de Pastas

```
agropeso/
├── android/          # Configurações Android
├── ios/              # Configurações iOS
├── lib/              # Código fonte Dart
├── linux/            # Configurações Linux
├── macos/            # Configurações macOS
├── test/             # Testes automatizados
├── web/              # Configurações Web
├── windows/          # Configurações Windows
├── pubspec.yaml      # Dependências do projeto
└── README.md         # Este arquivo
```

### Comandos Úteis

```bash
# Executar testes
flutter test

# Analisar código
flutter analyze

# Formatar código
dart format lib/

# Gerar APK de debug
flutter build apk --debug

# Gerar APK de release
flutter build apk --release
```

---

## 📝 Roadmap

- [ ] Implementar autenticação biométrica
- [ ] Adicionar sincronização com servidor
- [ ] Implementar backup e restore do banco de dados
- [ ] Adicionar relatórios de pesagem
- [ ] Implementar exportação para Excel/PDF
- [ ] Adicionar modo offline completo
- [ ] Implementar cache de consultas

---

## 🤝 Contribuição

Contribuições são bem-vindas! Para contribuir:

1. Faça um Fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

---

## 📄 Licença

Este projeto é proprietário e de uso restrito. Todos os direitos reservados.

---

## 📞 Contato

Para dúvidas, sugestões ou suporte técnico, entre em contato.

---

<div align="center">

**ChronoKairo Agropeso** - Sistema de Pesagem Agropecuária

*Desenvolvido com ❤️ usando Flutter*

</div>
