# Manual do Usuário - Agropeso

## Introdução
O Agropeso é um sistema completo para gestão de pesagem em contextos agropecuários, especialmente frigoríficos. Este manual guia você através de todas as funcionalidades do sistema.

## Primeiros Passos

### Login
1. Abra o aplicativo
2. Digite seu login e senha
3. Clique em "Entrar"

### Tela Principal
Após login, você verá:
- **Menu lateral**: Navegação entre seções
- **Dashboard**: Resumo de atividades
- **Botões de ação**: Pesagem rápida, novos lotes

## Funcionalidades Principais

### 1. Gestão de Lotes
Os lotes representam grupos de animais para pesagem.

#### Criar Novo Lote
1. Vá para "Lotes" > "Novo Lote"
2. Digite nome do lote
3. Selecione data
4. Salve

#### Editar Lote
1. Selecione lote na lista
2. Clique em "Editar"
3. Modifique informações
4. Salve

### 2. Cadastros Básicos

#### Animais
- **Número**: Identificação única
- **Espécie**: Bovino, suíno, etc.
- **Raça**: Angus, Hereford, etc.

#### Marcas
- Identificação visual dos animais

#### Procedências
- Origem dos animais (fazenda, região)

### 3. Pesagem
Processo principal do sistema.

#### Pesagem Individual
1. Selecione animal
2. Posicione na balança
3. Clique "Capturar Peso"
4. Confirme e salve

#### Pesagem em Lote
1. Selecione lote
2. Adicione animais
3. Execute pesagem sequencial
4. Gere relatório

### 4. Relatórios
- **Por lote**: Pesagens de um lote específico
- **Por período**: Pesagens em intervalo de datas
- **Por animal**: Histórico de pesagens

### 5. Configurações
- **Porta Serial**: Configurar comunicação com balança
- **Impressora**: Configurar etiquetas
- **Usuários**: Gerenciar acessos

## Comunicação com Balança

### Configuração
1. Vá para Configurações > Hardware
2. Selecione porta COM
3. Configure parâmetros:
   - Baud Rate: 9600
   - Data Bits: 8
   - Parity: None
   - Stop Bits: 1

### Teste de Conexão
1. Clique "Testar Conexão"
2. Verifique se balança responde
3. Ajuste configurações se necessário

## Impressão de Etiquetas

### Configuração da Impressora
1. Instale drivers da Zebra
2. Configure porta USB
3. Teste impressão

### Modelos de Etiqueta
- **Macho**: Etiquetas para animais machos
- **Fêmea**: Etiquetas para animais fêmeas
- **Personalizada**: Etiquetas customizadas

## Backup e Restauração

### Backup Automático
- Dados salvos diariamente
- Local: `backup/` folder

### Restauração
1. Vá para Configurações > Backup
2. Selecione arquivo de backup
3. Clique "Restaurar"

## Segurança

### Senhas
- Mínimo 8 caracteres
- Combinação de letras, números e símbolos

### Níveis de Acesso
- **Administrador**: Acesso total
- **Operador**: Pesagem e relatórios
- **Visualizador**: Apenas consulta

## Solução de Problemas

### Problema: Balança não conecta
**Solução**:
1. Verifique cabo USB
2. Teste em outra porta
3. Reinstale drivers USB-serial

### Problema: Erro ao salvar
**Solução**:
1. Verifique espaço em disco
2. Feche e reabra aplicativo
3. Execute backup

### Problema: Impressora não funciona
**Solução**:
1. Verifique conexão USB
2. Teste com outra impressora
3. Reinstale drivers

## Suporte
Para suporte técnico:
- Email: suporte@agropeso.com
- Telefone: (11) 9999-9999
- Horário: Segunda a sexta, 8h às 18h

## Atualizações
O sistema verifica automaticamente por atualizações. Para atualizar manualmente:
1. Vá para Configurações > Sobre
2. Clique "Verificar Atualizações"
3. Siga instruções na tela

---

*Versão do Manual: 1.0*
*Última atualização: Janeiro 2026*