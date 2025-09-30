# Peixe API

API para gerenciamento de pescadores e mercadorias usando NestJS, Prisma, Docker e PostgreSQL.

## Funcionalidades

- 🔐 Autenticação de administrador com JWT
- 👥 CRUD de pescadores
- 📦 CRUD de mercadorias (entrada/saída)
- 📊 Sistema de entradas por pescador
- 🐋 Docker para desenvolvimento e produção
- 🧪 Testes unitários e e2e
- 📚 Documentação automática com Swagger

## Tecnologias

- **NestJS** - Framework Node.js
- **Prisma** - ORM
- **PostgreSQL** - Banco de dados
- **Docker** - Containerização
- **JWT** - Autenticação
- **Swagger** - Documentação da API
- **Jest** - Testes

## Estrutura do Projeto (DDD)

```
src/
├── domain/               # Entidades de domínio e regras de negócio
│   ├── entities/         # Entidades do domínio
│   ├── repositories/     # Interfaces dos repositórios
│   └── services/         # Serviços de domínio
├── application/          # Casos de uso e lógica de aplicação
│   ├── usecases/         # Casos de uso
│   └── dtos/             # DTOs
├── infrastructure/       # Implementações técnicas
│   ├── database/         # Configuração do banco
│   ├── repositories/     # Implementação dos repositórios
│   └── auth/             # Autenticação
└── presentation/         # Controllers e middleware
    ├── controllers/      # Controllers REST
    └── middleware/       # Middleware
```

## Instalação e Execução

### Pré-requisitos
- Node.js 18+
- Docker e Docker Compose

### 1. Clonar o projeto
```bash
git clone <url-do-repo>
cd peixeapi
```

### 2. Instalar dependências
```bash
npm install
```

### 3. Configurar ambiente
```bash
cp .env.example .env
# Edite o .env conforme necessário
```

### 4. Subir o banco de dados
```bash
npm run docker:up
```

### 5. Executar migrações
```bash
npm run db:migrate
npm run db:generate
```

### 6. Popular banco com dados iniciais
```bash
npm run db:seed
```

### 7. Iniciar aplicação
```bash
# Desenvolvimento
npm run start:dev

# Produção
npm run start:prod
```

## Scripts Disponíveis

```bash
# Desenvolvimento
npm run start:dev        # Inicia em modo desenvolvimento
npm run start:debug      # Inicia em modo debug

# Build e produção
npm run build            # Build da aplicação
npm run start:prod       # Inicia em modo produção

# Database
npm run db:migrate       # Executa migrações
npm run db:generate      # Gera cliente Prisma
npm run db:studio        # Abre Prisma Studio
npm run db:seed          # Popula banco com dados

# Docker
npm run docker:up        # Sobe containers
npm run docker:down      # Para containers

# Testes
npm run test             # Testes unitários
npm run test:watch       # Testes em modo watch
npm run test:cov         # Testes com coverage
npm run test:e2e         # Testes e2e

# Code quality
npm run lint             # Executa linter
npm run format           # Formata código
```

## API Endpoints

### Autenticação
- `POST /auth/login` - Login do administrador

### Pescadores
- `GET /pescadores` - Lista todos os pescadores
- `GET /pescadores/:id` - Busca pescador por ID
- `POST /pescadores` - Cria novo pescador
- `PUT /pescadores/:id` - Atualiza pescador
- `DELETE /pescadores/:id` - Remove pescador

### Mercadorias
- `GET /mercadorias` - Lista todas as mercadorias
- `GET /mercadorias/:id` - Busca mercadoria por ID
- `POST /mercadorias` - Cria nova mercadoria
- `PUT /mercadorias/:id` - Atualiza mercadoria
- `DELETE /mercadorias/:id` - Remove mercadoria

### Entradas
- `GET /entradas` - Lista todas as entradas
- `GET /entradas/pescador/:id` - Lista entradas de um pescador
- `POST /entradas` - Registra nova entrada
- `PUT /entradas/:id` - Atualiza entrada
- `DELETE /entradas/:id` - Remove entrada

## Documentação

A documentação completa da API está disponível em:
- **Swagger UI**: http://localhost:3000/api
- **JSON Schema**: http://localhost:3000/api-json

## Testes

```bash
# Todos os testes
npm test

# Testes unitários com coverage
npm run test:cov

# Testes e2e
npm run test:e2e
```

## Estrutura do Banco de Dados

### Admin
- id (UUID)
- email (string, único)
- password (string, hash)
- createdAt (DateTime)
- updatedAt (DateTime)

### Pescador
- id (UUID)
- nome (string)
- createdAt (DateTime)
- updatedAt (DateTime)

### Mercadoria
- id (UUID)
- nome (string)
- valor (Decimal)
- tipo (ENTRADA | SAIDA)
- createdAt (DateTime)
- updatedAt (DateTime)

### Entrada
- id (UUID)
- pescadorId (UUID, FK)
- mercadoriaId (UUID, FK)
- quantidade (Integer)
- dataEntrada (DateTime)
- createdAt (DateTime)
- updatedAt (DateTime)

## Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## Licença

Este projeto está sob a licença MIT.