# MyPayments - Backend

Sistema backend API REST para gerenciamento de pagamentos, contas e transações financeiras.

## 📋 Descrição

MyPayments é uma aplicação backend desenvolvida em Node.js/Express que fornece uma API completa para:
- Autenticação e gerenciamento de usuários
- Cadastro e gerenciamento de contas
- Registro de transações financeiras
- Categorização de despesas
- Relatórios financeiros
- Gerenciamento de formas de pagamento

## 🛠️ Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** (v5.2.1) - Framework web
- **MySQL2** (v3.18.0) - Cliente MySQL
- **PostgreSQL** (v8.18.0) - Suporte a banco dados PostgreSQL
- **JWT** (v9.0.3) - Autenticação e segurança
- **bcrypt** (v6.0.0) - Criptografia de senhas
- **dotenv** (v17.3.1) - Variáveis de ambiente
- **Nodemon** (v3.1.14) - Ferramenta de desenvolvimento

## 📁 Estrutura do Projeto

```
backend/
├── controllers/          # Lógica de negócio
│   ├── categoria.js
│   ├── clientes.js
│   ├── contas.js
│   ├── formaPagamento.js
│   ├── login.js
│   ├── relatorio.js
│   └── transacoes.js
├── routes/              # Definição de rotas
│   ├── categoria.js
│   ├── cliente.js
│   ├── contas.js
│   ├── formaPagamento.js
│   ├── login.js
│   ├── relatorio.js
│   └── transacoes.js
├── db/                  # Configuração banco de dados
│   └── db.js
├── server.js            # Arquivo principal da aplicação
├── package.json         # Dependências do projeto
├── .env                 # Variáveis de ambiente
└── README.md           # Documentação
```

## 🚀 Como Iniciar

### Pré-requisitos
- Node.js (v14 ou superior)
- npm ou yarn
- MySQL ou PostgreSQL

### Instalação

1. **Clone o repositório**
```bash
cd mypayments/backend
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
BACKEND_PORT=3001
DB_HOST=seu_host_mysql
DB_PORT=3306
DB_USER=seu_usuario
DB_PASSWORD=sua_senha
DB_NAME=seu_banco_dados
JWT_SECRET=sua_chave_secreta_jwt
```

4. **Inicie o servidor**

**Desenvolvimento (com hot reload)**
```bash
npm run dev
```

**Produção**
```bash
npm start
```

O servidor estará disponível em `http://localhost:3001`

## 📡 Endpoints da API

### 🔐 Autenticação

#### Login
```
POST /api/login/post
Body: {
  "email": "string",
  "senha": "string"
}
Response: {
  "token": "JWT_TOKEN",
  "usuario": {...}
}
```

### 👥 Usuários/Clientes

#### Listar todos os usuários
```
GET /api/user/get
```

#### Cadastrar novo usuário
```
POST /api/user/post
Body: {
  "nome": "string",
  "email": "string",
  "senha": "string",
  "confirmarSenha": "string"
}
```

### 💳 Contas

#### Listar contas
```
GET /api/contas
```

#### Criar nova conta
```
POST /api/contas
Body: {
  "user_id": "integer",
  "tipo_pagamento": "integer (FK formas_pagamento)",
  "nome": "string"
}
```

### 💰 Formas de Pagamento

#### Buscar formas de pagamento
```
GET /api/formaPagamento/get
```

#### Criar nova forma de pagamento
```
POST /api/formaPagamento/post
Body: {
  "tipo": "string"
}
```

### 📂 Categorias

#### Listar categorias
```
GET /api/listarCategoria
```

### 💸 Transações

#### Listar todas as transações
```
GET /api/transacoes
```

#### Criar transação
```
POST /api/transacoes
Body: {
  "conta_id": "integer",
  "categoria_id": "integer",
  "valor": "float",
  "descricao": "string",
  "data": "date"
}
```

### 📊 Relatórios

#### Gerar relatório
```
GET /api/relatorio
```

## 🔒 Segurança

- **Criptografia de senhas**: Utiliza bcrypt para hash seguro de senhas
- **Autenticação JWT**: Tokens JWT para autenticação de rotas protegidas
- **CORS**: Configurado para requisições seguras
- **Validação de entrada**: Limite de tamanho de requisição (16MB)

## 🔧 Variáveis de Ambiente

| Variável | Descrição | Exemplo |
|----------|-----------|---------|
| `BACKEND_PORT` | Porta do servidor | 3001 |
| `DB_HOST` | Host do banco de dados | localhost |
| `DB_PORT` | Porta do banco de dados | 3306 |
| `DB_USER` | Usuário do banco de dados | root |
| `DB_PASSWORD` | Senha do banco de dados | senha |
| `DB_NAME` | Nome do banco de dados | mypayments |
| `JWT_SECRET` | Chave secreta JWT | chave_forte |

## 📝 Scripts Disponíveis

```bash
# Iniciar servidor em desenvolvimento
npm run dev

# Iniciar servidor em produção
npm start

# Executar testes
npm test
```

## 🐛 Troubleshooting

### Erro de conexão com banco de dados
- Verifique se o MySQL/PostgreSQL está rodando
- Confirme as credenciais no arquivo `.env`
- Certifique-se que o banco de dados foi criado

### Porta já em uso
- Altere a porta em `.env`
- Ou finalize o processo usar a porta: `netstat -ano | findstr :<porta>`

### Erro com JWT
- Verifique se `JWT_SECRET` está definido em `.env`
- Certifique-se que o token está sendo enviado no header `Authorization: Bearer <token>`

## 🤝 Contribuição

Para contribuir com melhorias:
1. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
2. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
3. Push para a branch (`git push origin feature/AmazingFeature`)
4. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a licença ISC.

## ✉️ Suporte

Para dúvidas ou problemas, entre em contato com a equipe de desenvolvimento.

---

**Última atualização**: Abril de 2026
