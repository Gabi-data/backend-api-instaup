# 🚀 Backend API - Instaup

API REST desenvolvida com Node.js e Express para gerenciamento de usuários, com operações completas de CRUD.

## 🛠️ Tecnologias utilizadas

- [Node.js](https://nodejs.org/)
- [Express](https://expressjs.com/)
- [MySQL](https://www.mysql.com/)
- [Nodemon](https://nodemon.io/)
- [CORS](https://www.npmjs.com/package/cors)

## 📋 Pré-requisitos

Antes de começar, você precisa ter instalado:
- [Node.js](https://nodejs.org/) (v18 ou superior)
- [MySQL](https://www.mysql.com/)
- [Git](https://git-scm.com/)

## ⚙️ Como rodar localmente

```bash
# Clone o repositório
git clone https://github.com/Gabi-data/backend-api-instaup.git

# Entre na pasta
cd backend-api-instaup

# Instale as dependências
npm install

# Crie o arquivo .env com suas variáveis (veja abaixo)

# Inicie o servidor
npm start
```

## 🔐 Variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=sua_senha
DB_NAME=nome_do_banco
PORT=8800
```

## 🔗 Endpoints

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/` | Lista todos os usuários |
| POST | `/` | Cria um novo usuário |
| PUT | `/:id` | Atualiza um usuário |
| DELETE | `/:id` | Remove um usuário |

## 📦 Estrutura do projeto

api/
├── controllers/
│   └── user.js
├── routes/
│   └── users.js
├── db.js
├── index.js
└── package.json

## 👩‍💻 Autora

Feito por **Gabrielly** — [GitHub](https://github.com/Gabi-data)
