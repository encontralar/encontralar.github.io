# API Reference

## Visão Geral
Esta seção documenta a API do sistema Agropeso, incluindo endpoints, modelos de dados e integrações.

## Endpoints Principais

### Pesagem
- `POST /api/pesagem` - Registrar nova pesagem
- `GET /api/pesagem/{id}` - Obter pesagem por ID
- `GET /api/pesagem/lote/{loteId}` - Listar pesagens de um lote

### Lotes
- `POST /api/lotes` - Criar novo lote
- `GET /api/lotes` - Listar lotes
- `PUT /api/lotes/{id}` - Atualizar lote

### Animais
- `POST /api/animais` - Cadastrar animal
- `GET /api/animais/{id}` - Obter animal por ID

## Modelos de Dados

### Animal
```json
{
  "id": "string",
  "numero": "string",
  "peso": "number",
  "loteId": "string",
  "dataPesagem": "date"
}
```

### Lote
```json
{
  "id": "string",
  "nome": "string",
  "dataCriacao": "date",
  "animais": ["animal[]"]
}
```

## Autenticação
O sistema utiliza JWT para autenticação. Incluir o token no header `Authorization: Bearer {token}`.

## Integrações
- **Balança Serial**: Comunicação via porta serial RS-232
- **Banco de Dados**: SQLite local e PostgreSQL remoto
- **Impressão**: Zebra printers para etiquetas