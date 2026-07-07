# Guia de Deploy

## Pré-requisitos

### Sistema
- Windows 7/8/10/11
- Java 8 ou superior
- Flutter SDK 3.9+
- Android Studio (para desenvolvimento mobile)

### Hardware
- Balança digital com porta serial RS-232
- Impressora Zebra (opcional)
- Placa-mãe compatível (drivers incluídos)

## Instalação

### 1. Clonagem do Repositório
```bash
git clone <url-do-repositorio>
cd agropeso
```

### 2. Dependências Flutter
```bash
flutter pub get
```

### 3. Drivers de Hardware
Instalar drivers necessários:
- Drivers da placa-mãe (ASUS/Intel)
- Drivers de áudio (Realtek)
- Drivers de rede (Realtek)
- Drivers USB-serial (Moschip)

### 4. Configuração da Porta Serial
- Identificar porta COM da balança
- Configurar baud rate (geralmente 9600)
- Testar comunicação

## Build

### Android
```bash
flutter build apk --release
```

### Windows
```bash
flutter build windows
```

### Java (Subsistemas)
```bash
cd subprojects/Frigorifico
javac -cp "lib/*" *.java
```

## Deploy

### Aplicativo Mobile
- Instalar APK no dispositivo Android
- Conceder permissões de localização e armazenamento

### Aplicativo Desktop
- Executar `flutter run` para desenvolvimento
- Para produção, usar builds otimizados

### Subsistemas Java
- Executar JARs com Java Web Start
- Configurar web server para JNLP

## Configuração de Produção

### Banco de Dados
- SQLite para dados locais
- PostgreSQL para dados centralizados (opcional)

### Segurança
- Configurar senhas fortes
- Habilitar criptografia de dados
- Configurar backups automáticos

## Monitoramento
- Logs de aplicação em `logs/`
- Monitorar comunicação serial
- Verificar integridade do banco de dados

## Troubleshooting

### Problemas Comuns
1. **Porta serial não encontrada**: Verificar drivers USB-serial
2. **Erro de comunicação**: Checar configurações da balança
3. **Crash na impressão**: Verificar drivers da impressora

### Logs
- Verificar `logs/app.log` para erros
- Usar `flutter logs` para debug mobile