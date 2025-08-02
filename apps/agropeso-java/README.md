# Agropeso - Sistema Frigorífico

Sistema de gestão para frigorífico com controle de pesagem, etiquetagem e relatórios desenvolvido em JavaFX.

## 📋 Funcionalidades

- 🏭 Gestão de animais e procedências
- ⚖️ Integração com balanças via porta serial
- 🏷️ Geração e impressão de etiquetas
- 📊 Relatórios de pesagem e expedição
- 👥 Controle de usuários e permissões
- 📦 Gestão de pedidos e romaneios

## 🛠️ Pré-requisitos

- Java JDK 8 ou superior
- Maven 3.6+
- PostgreSQL 9.6+
- Impressora de etiquetas Zebra
- Balança com comunicação serial

## ⚙️ Configuração

### 1. Banco de Dados
```sql
-- Criar banco PostgreSQL
CREATE DATABASE agropeso;
-- Configurar usuário e permissões
```

### 2. Porta Serial
- Instalar drivers RXTX para comunicação serial
- Configurar porta COM da balança

### 3. Impressora
- Instalar drivers Zebra
- Configurar templates de etiquetas

## 🚀 Instalação

### Usando Maven
```bash
# Clonar repositório
git clone https://github.com/usuario/Agropeso.git
cd Agropeso

# Compilar projeto
mvn clean compile

# Executar aplicação
mvn javafx:run

# Gerar JAR executável
mvn clean package
```

### Usando JAR Pré-compilado
```bash
# Executar versão distribuída
java -jar dist/Frigorifico.jar
```

## 📁 Estrutura do Projeto

```
Agropeso/
├── src/main/java/          # Código fonte
│   ├── balanca/           # Comunicação serial
│   ├── controller/        # Controladores JavaFX
│   ├── dao/              # Acesso a dados
│   ├── database/         # Configuração BD
│   ├── model/            # Modelos de dados
│   └── view/             # Classes auxiliares UI
├── src/main/resources/    # Recursos
│   ├── fxml/             # Interfaces JavaFX
│   ├── css/              # Estilos
│   ├── images/           # Imagens
│   └── jasper/           # Relatórios
├── lib/                  # Bibliotecas JAR
├── dist/                 # Versões compiladas
├── templates/            # Modelos etiquetas
└── drivers/              # Drivers necessários
```

## 🔧 Configuração da Aplicação

### Conexão Banco de Dados
Editar configurações em `src/main/resources/database.properties`:
```properties
db.host=localhost
db.port=5432
db.name=agropeso
db.user=postgres
db.password=senha
```

### Porta Serial
Configurar no menu Configurações > Porta Serial:
- Porta: COM1, COM2, etc.
- Baud Rate: 9600
- Data Bits: 8
- Stop Bits: 1
- Parity: None

## 📈 Uso

1. **Login**: Acesse com usuário e senha
2. **Cadastros**: Configure marcas, procedências e animais
3. **Pesagem**: Realize pesagem com integração da balança
4. **Etiquetas**: Imprima etiquetas automaticamente
5. **Relatórios**: Gere relatórios de produção

## 🐛 Solução de Problemas

### Erro de Porta Serial
- Verificar se a porta está disponível
- Instalar drivers RXTX
- Verificar permissões no Linux/Mac

### Erro de Conexão BD
- Verificar se PostgreSQL está rodando
- Confirmar credenciais de acesso
- Testar conectividade de rede

### Problemas de Impressão
- Verificar drivers da impressora
- Conferir templates de etiqueta
- Testar impressão manual

## 📄 Licença

Este projeto está licenciado sob [MIT License](LICENSE).

## 👥 Suporte

Para suporte técnico:
- 📧 Email: suporte@agropeso.com
- 📱 Telefone: (xx) xxxx-xxxx
- 🌐 Website: www.agropeso.com