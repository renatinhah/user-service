# 🚀 Projeto NestJS (API com JWT e PostgreSQL)

Backend em **Node.js/NestJS** com autenticação via **JWT** e persistência em **PostgreSQL**.

---

## ▶️ Configuração inicial

1. Crie o arquivo `.env` na raiz do projeto de acordo com o env.example

⚠️ Se o seu banco exigir SSL (ex: Aiven, Render, Railway), você também precisa configurar o certificado:

Crie a pasta certs/ na raiz do projeto.

Salve o certificado do provedor com o nome ca.pem.


## ▶️ Rodando a aplicação em dev

```npm install
npm run start:dev
```

## ▶️ Rodando a aplicação produção/docker

```bash
docker-compose up --build
```

## 📂 Estrutura do projeto

```
src/
 ├── auth/             # Autenticação (JWT, Local Strategy, Guards)
 │   └── dto/          # Data Transfer Objects (ex: LoginDto)
 │   ├── auth.module.ts
 │   ├── auth.service.ts
 │   ├── jwt.strategy.ts
 │   ├── jwt.guard.ts
 │   └── local.strategy.ts
 │
 ├── users/            # Usuários (entidade, serviço, controller)
 │   └── dto/          # DTOs do usuário
 │   ├── user.entity.ts
 │   ├── users.module.ts
 │   ├── users.service.ts
 │   └── users.controller.ts
 │
 ├── seeds/            # Seeders para dados iniciais
 │   ├── seed.controller.ts
 │   └── seeder.ts
 │
 ├── certs/            # Certificado CA (se usar PostgreSQL Aiven SSL)
 │   └── ca.pem
 │
 ├── app.module.ts     # Módulo raiz
 ├── app.controller.ts
 ├── app.service.ts
 └── main.ts           # Ponto de entrada da aplicação
```

---

## 🧪 Scripts para rodar a aplicação NestJS localmente
- `npm run start:dev` → roda em modo desenvolvimento (hot reload)
- `npm run start:prod` → roda em modo produção
- `npm run test` → executa testes unitários
- `npm run build` → gera build de produção

---

## 🔑 Autenticação e uso do JWT

### 1. Login

Faça uma requisição **POST** para `/auth/login` enviando as credenciais (exemplo com usuário/senha):

```http
POST http://localhost:3000/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "123456"
}
```

Resposta esperada:

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR..."
}
```

---

### 2. Acessando rotas protegidas

Use o token recebido no cabeçalho **Authorization**:

```http
GET http://localhost:3000/users
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR...
```

---

## 📌 Próximos passos

- [ ] Documentar rotas da API (ex: Swagger em `/api-docs`)
- [ ] Adicionar configuração do banco de dados (ex: PostgreSQL + TypeORM/Prisma)
- [ ] Criar exemplos de seeders para popular dados iniciais
- [ ] Configurar testes end-to-end (E2E)
- [ ] Criar workflow de CI/CD (ex: GitHub Actions)