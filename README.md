# BeeClouds — Gestão de Objetos

Sistema de cadastro e gestão de objetos encontrados, construído com Next.js 14, shadcn/ui, NextAuth.js (JWT) e json-server.

---

## Pré-requisitos

- Node.js 18+
- npm ou yarn

---

## Instalação

```bash
npm install
```

---

## Executar em desenvolvimento

O comando abaixo sobe o Next.js (porta 3000) e o json-server (porta 3001) simultaneamente:

```bash
npm run dev
```

Acesse: **http://localhost:3000/beeclouds**

---

## Credenciais padrão

| Campo | Valor |
|-------|-------|
| Email | admin@beeclouds.com |
| Senha | admin123 |

> Configuráveis em `.env.local` via `ADMIN_EMAIL` e `ADMIN_PASSWORD`.

---

## Estrutura do projeto

```
beeclouds-app/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts   # NextAuth handler
│   │   │   └── objects/
│   │   │       ├── route.ts                  # GET (lista) / POST (criar)
│   │   │       └── [id]/route.ts             # GET / PUT / DELETE por ID
│   │   ├── login/page.tsx                    # Página de login
│   │   ├── page.tsx                          # Dashboard principal
│   │   ├── layout.tsx
│   │   ├── providers.tsx
│   │   └── globals.css
│   ├── components/
│   │   ├── ui/                               # Componentes shadcn/ui
│   │   ├── Navbar.tsx
│   │   ├── ObjectForm.tsx                    # Formulário de cadastro/edição
│   │   └── ObjectList.tsx                    # Lista com editar/remover
│   ├── lib/
│   │   ├── api.ts                            # Client do json-server (axios)
│   │   ├── auth.ts                           # Configuração NextAuth
│   │   └── utils.ts
│   ├── middleware.ts                          # Proteção de rotas
│   └── types/
│       └── next-auth.d.ts
├── db.json                                    # Banco de dados json-server
├── next.config.js                             # basePath: /beeclouds
├── .env.local
└── package.json
```

---

## Variáveis de ambiente

Copie `.env.example` para `.env.local` e ajuste conforme necessário:

```env
NEXTAUTH_SECRET=beeclouds-super-secret-jwt-key-2024
NEXTAUTH_URL=http://localhost:3000/beeclouds
JSON_SERVER_URL=http://localhost:3001
ADMIN_EMAIL=admin@beeclouds.com
ADMIN_PASSWORD=admin123
```

---

## API Routes (Next.js)

| Método | Rota | Descrição |
|--------|------|-----------|
| `GET` | `/beeclouds/api/objects` | Lista todos os objetos |
| `POST` | `/beeclouds/api/objects` | Cria um novo objeto |
| `GET` | `/beeclouds/api/objects/:id` | Busca objeto por ID |
| `PUT` | `/beeclouds/api/objects/:id` | Atualiza objeto por ID |
| `DELETE` | `/beeclouds/api/objects/:id` | Remove objeto por ID |

Todas as rotas exigem autenticação via sessão JWT (NextAuth).

---

## Funcionalidades

- ✅ Autenticação JWT com NextAuth
- ✅ basePath `/beeclouds`
- ✅ Cadastro de objetos (descrição, quantidade, origem)
- ✅ Listagem com data de cadastro
- ✅ Edição inline
- ✅ Remoção com confirmação
- ✅ Validação de formulários com Zod + React Hook Form
- ✅ Notificações toast
- ✅ Layout responsivo com shadcn/ui
- ✅ json-server como banco de dados
