# Guia de Instalação

## Pré-requisitos

### Sistema Operacional
- **Windows**: 7, 8, 8.1, 10, 11
- **Linux**: Ubuntu 18.04+, Fedora 30+
- **macOS**: 10.14+

### Software Necessário
- **Java**: JDK 8 ou superior
- **Flutter**: SDK 3.9.0+
- **Dart**: 3.9.0+
- **Android Studio**: Para desenvolvimento mobile (opcional)
- **Visual Studio Code**: IDE recomendada

### Pré-requisitos para Mafrico (Sistema de Relatórios)
- **Java JDK 8**: Versão 8u161 ou superior
- **PostgreSQL**: Versão 9.6.3 ou superior
- **TeraTerm**: Versão 4.102 ou superior (para comunicação serial/Telnet)
- **PuTTY**: Versão 0.71 ou superior (para SSH/Telnet)
- **pgAdmin**: Ferramenta de administração para PostgreSQL (opcional)

### Hardware
- **Processador**: Intel Core i3 ou superior
- **Memória RAM**: 4GB mínimo, 8GB recomendado
- **Armazenamento**: 2GB de espaço livre
- **Portas**: USB para balança serial

## Instalação Passo-a-Passo

### 1. Instalar Java
```bash
# Windows
# Baixar JDK 8 de https://adoptium.net/

# Linux
sudo apt update
sudo apt install openjdk-8-jdk

# macOS
brew install openjdk@8
```

### 2. Instalar Flutter
```bash
# Baixar Flutter SDK de https://flutter.dev/docs/get-started/install
# Extrair para C:\src\flutter (Windows) ou ~/flutter (Linux/macOS)

# Adicionar ao PATH
export PATH="$PATH:`pwd`/flutter/bin"
```

### 3. Verificar Instalação
```bash
flutter doctor
```

### 4. Clonar Repositório
```bash
git clone <url-do-repositorio>
cd agropeso
```

### 5. Instalar Dependências
```bash
flutter pub get
```

### 6. Instalar Drivers
- **Placa-mãe**: Drivers ASUS/Intel
- **USB-Serial**: Drivers Moschip
- **Áudio**: Drivers Realtek
- **Rede**: Drivers Realtek

## Configuração Inicial

### Porta Serial
1. Conectar balança à porta USB
2. Identificar porta COM no Gerenciador de Dispositivos
3. Configurar no aplicativo:
   - Porta: COM3 (exemplo)
   - Baud Rate: 9600
   - Data Bits: 8
   - Stop Bits: 1

### Banco de Dados
O SQLite é criado automaticamente na primeira execução.

### Usuário Administrador
- Login: admin
- Senha: admin123 (alterar após primeiro login)

## Teste da Instalação

### Executar Aplicativo
```bash
flutter run
```

### Testar Comunicação Serial
1. Abrir aplicativo
2. Ir para configurações
3. Testar conexão com balança

### Testar Impressão
1. Configurar impressora Zebra
2. Imprimir etiqueta de teste

## Solução de Problemas

### Flutter não reconhecido
- Verificar se Flutter está no PATH
- Reiniciar terminal
- Executar `flutter doctor` novamente

### Erro de porta serial
- Verificar drivers USB-serial instalados
- Testar com outra porta USB
- Verificar cabo da balança

### Problemas de build
- Executar `flutter clean`
- Depois `flutter pub get`
- Verificar versão do Flutter

## Próximos Passos
Após instalação, consulte o [Manual do Usuário](USER_MANUAL.md) para aprender a usar o sistema.