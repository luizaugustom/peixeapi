# 📚 Documentação Completa das Rotas da API

## 🔗 URL Base
```
http://localhost:3000
```

## 🛡️ Autenticação
A API usa autenticação JWT. Após o login, inclua o token no header:
```
Authorization: Bearer {token}
```

---

## 🔐 AUTENTICAÇÃO

### POST /auth/login
**Descrição:** Login do administrador

**Headers:**
```
Content-Type: application/json
```

**Body:**
```json
{
  "email": "admin@peixeapi.com",
  "password": "admin123"
}
```

**Resposta de Sucesso (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "Bearer",
  "expires_in": 3600
}
```

**Erros Possíveis:**
- **400 Bad Request:** Dados inválidos
- **401 Unauthorized:** Credenciais inválidas

---

## 👥 PESCADORES

### GET /pescadores
**Descrição:** Lista todos os pescadores

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta de Sucesso (200):**
```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174000",
    "nome": "João Pescador",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### GET /pescadores/:id
**Descrição:** Busca pescador por ID

**Headers:**
```
Authorization: Bearer {token}
```

**Parâmetros:**
- `id` (string): ID do pescador

**Resposta de Sucesso (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "nome": "João Pescador",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

**Erros Possíveis:**
- **404 Not Found:** Pescador não encontrado

### POST /pescadores
**Descrição:** Cadastra novo pescador

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "João Pescador"
}
```

**Resposta de Sucesso (201):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "nome": "João Pescador",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

**Erros Possíveis:**
- **400 Bad Request:** Nome é obrigatório

### PUT /pescadores/:id
**Descrição:** Atualiza pescador existente

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Parâmetros:**
- `id` (string): ID do pescador

**Body:**
```json
{
  "nome": "João Pescador Silva"
}
```

**Resposta de Sucesso (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174000",
  "nome": "João Pescador Silva",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T11:45:00Z"
}
```

### DELETE /pescadores/:id
**Descrição:** Remove pescador

**Headers:**
```
Authorization: Bearer {token}
```

**Parâmetros:**
- `id` (string): ID do pescador

**Resposta de Sucesso (204):** Sem conteúdo

---

## 📦 MERCADORIAS

### GET /mercadorias
**Descrição:** Lista todas as mercadorias

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta de Sucesso (200):**
```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174001",
    "nome": "Peixe Fresco",
    "valor": 25.50,
    "tipo": "ENTRADA",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  },
  {
    "id": "123e4567-e89b-12d3-a456-426614174002",
    "nome": "Combustível",
    "valor": -50.00,
    "tipo": "SAIDA",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### GET /mercadorias/:id
**Descrição:** Busca mercadoria por ID

**Headers:**
```
Authorization: Bearer {token}
```

**Parâmetros:**
- `id` (string): ID da mercadoria

**Resposta de Sucesso (200):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174001",
  "nome": "Peixe Fresco",
  "valor": 25.50,
  "tipo": "ENTRADA",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### POST /mercadorias
**Descrição:** Cadastra nova mercadoria

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "Peixe Fresco",
  "valor": 25.50,
  "tipo": "ENTRADA"
}
```

**Importante:**
- `tipo: "ENTRADA"` → `valor` deve ser **positivo**
- `tipo: "SAIDA"` → `valor` deve ser **negativo**

**Resposta de Sucesso (201):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174001",
  "nome": "Peixe Fresco",
  "valor": 25.50,
  "tipo": "ENTRADA",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### PUT /mercadorias/:id
**Descrição:** Atualiza mercadoria existente

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**
```json
{
  "nome": "Peixe Fresco Premium",
  "valor": 30.00,
  "tipo": "ENTRADA"
}
```

### DELETE /mercadorias/:id
**Descrição:** Remove mercadoria

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta de Sucesso (204):** Sem conteúdo

---

## 📊 ENTRADAS

### GET /entradas
**Descrição:** Lista todas as entradas de todos os pescadores

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta de Sucesso (200):**
```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174003",
    "pescadorId": "123e4567-e89b-12d3-a456-426614174000",
    "mercadoriaId": "123e4567-e89b-12d3-a456-426614174001",
    "quantidade": 10,
    "dataEntrada": "2024-01-15T10:30:00Z",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### GET /entradas/pescador/:pescadorId
**Descrição:** Lista todas as entradas de um pescador específico

**Headers:**
```
Authorization: Bearer {token}
```

**Parâmetros:**
- `pescadorId` (string): ID do pescador

**Resposta de Sucesso (200):**
```json
[
  {
    "id": "123e4567-e89b-12d3-a456-426614174003",
    "pescadorId": "123e4567-e89b-12d3-a456-426614174000",
    "mercadoriaId": "123e4567-e89b-12d3-a456-426614174001",
    "quantidade": 10,
    "dataEntrada": "2024-01-15T10:30:00Z",
    "createdAt": "2024-01-15T10:30:00Z",
    "updatedAt": "2024-01-15T10:30:00Z"
  }
]
```

### GET /entradas/:id
**Descrição:** Busca entrada por ID

**Headers:**
```
Authorization: Bearer {token}
```

**Parâmetros:**
- `id` (string): ID da entrada

### POST /entradas
**Descrição:** Registra nova entrada

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**
```json
{
  "pescadorId": "123e4567-e89b-12d3-a456-426614174000",
  "mercadoriaId": "123e4567-e89b-12d3-a456-426614174001",
  "quantidade": 10,
  "dataEntrada": "2024-01-15T10:30:00Z"
}
```

**Validações:**
- `pescadorId` deve existir
- `mercadoriaId` deve existir
- `quantidade` deve ser maior que 0
- `dataEntrada` não pode ser no futuro

**Resposta de Sucesso (201):**
```json
{
  "id": "123e4567-e89b-12d3-a456-426614174003",
  "pescadorId": "123e4567-e89b-12d3-a456-426614174000",
  "mercadoriaId": "123e4567-e89b-12d3-a456-426614174001",
  "quantidade": 10,
  "dataEntrada": "2024-01-15T10:30:00Z",
  "createdAt": "2024-01-15T10:30:00Z",
  "updatedAt": "2024-01-15T10:30:00Z"
}
```

### PUT /entradas/:id
**Descrição:** Atualiza entrada existente

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Body:**
```json
{
  "pescadorId": "123e4567-e89b-12d3-a456-426614174000",
  "mercadoriaId": "123e4567-e89b-12d3-a456-426614174001",
  "quantidade": 15,
  "dataEntrada": "2024-01-15T14:30:00Z"
}
```

### DELETE /entradas/:id
**Descrição:** Remove entrada

**Headers:**
```
Authorization: Bearer {token}
```

**Resposta de Sucesso (204):** Sem conteúdo

---

## 🚨 TRATAMENTO DE ERROS

### Formato Padrão de Erro
```json
{
  "statusCode": 400,
  "timestamp": "2024-01-15T10:30:00Z",
  "path": "/pescadores",
  "method": "POST",
  "message": "Nome é obrigatório"
}
```

### Códigos de Status HTTP

| Código | Descrição |
|--------|-----------|
| 200 | Sucesso |
| 201 | Criado com sucesso |
| 204 | Removido com sucesso |
| 400 | Dados inválidos |
| 401 | Não autorizado |
| 404 | Recurso não encontrado |
| 500 | Erro interno do servidor |

---

## 🧪 EXEMPLOS DE USO

### Fluxo Completo de Uso

#### 1. Fazer Login
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "admin@peixeapi.com",
    "password": "admin123"
  }'
```

#### 2. Criar Pescador
```bash
curl -X POST http://localhost:3000/pescadores \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "João Pescador"
  }'
```

#### 3. Criar Mercadoria de Entrada
```bash
curl -X POST http://localhost:3000/mercadorias \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Peixe Fresco",
    "valor": 25.50,
    "tipo": "ENTRADA"
  }'
```

#### 4. Registrar Entrada
```bash
curl -X POST http://localhost:3000/entradas \
  -H "Authorization: Bearer {token}" \
  -H "Content-Type: application/json" \
  -d '{
    "pescadorId": "id-do-pescador",
    "mercadoriaId": "id-da-mercadoria",
    "quantidade": 10,
    "dataEntrada": "2024-01-15T10:30:00Z"
  }'
```

---

## 📋 NOTAS IMPORTANTES

1. **Tipos de Mercadoria:**
   - `ENTRADA`: Valor deve ser **positivo** (receita)
   - `SAIDA`: Valor deve ser **negativo** (despesa)

2. **Formato de Data:**
   - Use formato ISO 8601: `YYYY-MM-DDTHH:mm:ssZ`
   - Exemplo: `2024-01-15T10:30:00Z`

3. **IDs:**
   - Todos os IDs são UUIDs v4
   - Exemplo: `123e4567-e89b-12d3-a456-426614174000`

4. **Autenticação:**
   - Token JWT expira em 1 hora
   - Renovar token fazendo novo login

5. **Documentação Interativa:**
   - Acesse: `http://localhost:3000/api`
   - Interface Swagger com todos os endpoints

---

## 🎯 DADOS INICIAIS

**Admin Padrão:**
- Email: `admin@peixeapi.com`
- Senha: `admin123`

**Pescadores de Exemplo:**
- João Pescador
- Maria da Praia

**Mercadorias de Exemplo:**
- Peixe Fresco (R$ 25,50 - ENTRADA)
- Combustível (R$ -50,00 - SAIDA)
- Camarão (R$ 45,00 - ENTRADA)