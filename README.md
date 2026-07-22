# imersao-capacitabrasil - Sistema de Gestão de Consultorias

![Status](https://img.shields.io/badge/Status-Concluído-green)

## 📷 Screenshots do Site
<img width="1873" height="913" alt="image" src="https://github.com/user-attachments/assets/16f804b8-402f-4855-9851-35d5fe79724b" />
<img width="802" height="903" alt="image" src="https://github.com/user-attachments/assets/1143bf90-1880-4326-b08b-f9ea12be0108" />
<img width="1455" height="762" alt="image" src="https://github.com/user-attachments/assets/7db14ea7-a767-418f-a67d-94120569a373" />


## 📋 Sobre o Projeto

O repositório contém uma plataforma completa de gestão de consultorias, desenvolvida como um projeto de imersão técnica para uma empresa anônima de Fortaleza. O sistema permite gerenciar consultorias, projetos, usuários e suas respectivas permissões de forma integrada e intuitiva.

A aplicação foi construída com uma arquitetura moderna separando Front-End e Back-End, proporcionando uma experiência de usuário responsiva e uma API robusta e escalável.

## ✨ Features Implementadas

### Autenticação e Autorização

- ✅ Sistema de login e registro de usuários
- ✅ Recuperação de senha com código de verificação
- ✅ Autenticação JWT (tokens)
- ✅ Sistema de roles e permissões
- ✅ Proteção de rotas baseada em perfis

### Gestão de Consultorias

- ✅ Lista de consultorias com filtros
- ✅ Criação de novas consultorias
- ✅ Alteração de status de consultorias
- ✅ Vinculação de responsáveis às consultorias
- ✅ Validação de dados de entrada

### Gestão de Usuários

- ✅ Visualização de perfil de usuário
- ✅ Alteração de informações pessoais
- ✅ Troca de senha
- ✅ Gerenciamento de roles (Admin, Usuário, etc)

### Gestão de Projetos

- ✅ Criação e visualização de projetos
- ✅ Associação de projetos a consultorias
- ✅ Rastreamento de progresso

### Gerenciamento de Arquivos

- ✅ Upload de arquivos
- ✅ Associação de arquivos a consultorias e projetos

### Painel Administrativo

- ✅ Dashboard de configuração
- ✅ Gerenciamento de usuários
- ✅ Controle de permissões

## 🔒 Segurança

- ✅ Senhas são hashadas antes de serem armazenadas
- ✅ Autenticação via JWT com expiração de tokens
- ✅ Validação de entrada em todas as rotas
- ✅ Proteção contra CSRF
- ✅ Controle de acesso baseado em roles (RBAC)

## 🛠️ Tecnologias Utilizadas

### Backend

- **Node.js** - Ambiente de execução JavaScript no servidor
- **Express.js** - Framework web para construção de APIs REST
- **Prisma** - ORM (Object-Relational Mapping) para gerenciamento do banco de dados
- **PostgreSQL** - Banco de dados relacional (configurável via Prisma)
- **JWT** - JSON Web Tokens para autenticação e autorização
- **Nodemailer/SMTP** - Serviço de email para recuperação de senha

### Frontend

- **React 18** - Biblioteca JavaScript para construção de interfaces
- **Vite** - Bundler moderno e rápido para desenvolvimento
- **CSS3** - Estilização da aplicação
- **Axios** - Cliente HTTP para requisições à API
- **JavaScript ES6+** - Linguagem de programação

### Arquitetura

- **MVC adaptado** no backend (Controllers, Routes, Services)
- **Componentização** no frontend (Componentes React reutilizáveis)
- **Separação de responsabilidades** (autenticação, validação, manipulação de dados)

## 📦 Estrutura do Projeto

```
guerreiros_saiyajin/
├── backend/
│   ├── authCR/              # Autenticação (Controllers, Routes)
│   ├── consultoriaCR/       # Gestão de consultorias
│   ├── FileCR/              # Gerenciamento de arquivos
│   ├── ProjetoCR/           # Gestão de projetos
│   ├── RolesCR/             # Gestão de roles e permissões
│   ├── UsersCR/             # Gestão de usuários
│   ├── prisma/              # Configuração do Prisma e migrações
│   ├── index.js             # Entrada da aplicação
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/      # Componentes React reutilizáveis
    │   ├── pages/           # Páginas da aplicação
    │   ├── services/        # Serviços (API, utilitários)
    │   ├── utils/           # Funções utilitárias
    │   ├── App.jsx
    │   └── main.jsx
    ├── public/              # Arquivos estáticos
    ├── vite.config.js
    └── package.json
```

## 🚀 Como Instalar e Rodar Localmente

### Pré-requisitos

- Node.js (versão 16 ou superior)
- npm ou yarn
- Git
- Um banco de dados SQL (PostgreSQL ou MySQL)

### 1. Clonar o Repositório

```bash
git clone <url-do-repositorio>
cd guerreiros_saiyajin
```

### 2. Configurar o Backend

```bash
cd backend

# Instalar dependências
npm install

# Criar arquivo .env na raiz de backend
# Adicione as variáveis de ambiente necessárias:
# DATABASE_URL=seu_banco_dados_url
# JWT_SECRET=sua_chave_secreta
# SMTP_USER=seu_email
# SMTP_PASSWORD=sua_senha
# PORT=5000

# Criar a pasta prisma
npx prisma generate

# Executar migrações do Prisma
npx prisma migrate dev

# Iniciar o servidor
npm start
```

O backend estará disponível em `http://localhost:5000`

### 3. Configurar o Frontend

```bash
cd ../frontend

# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev
```

O frontend estará disponível em `http://localhost:5173` (ou a porta que o Vite indicar)

### 4. Acessar a Aplicação

Abra seu navegador e acesse:

```
http://localhost:5173
```

**Crie a sua conta:**

- na página de cadastro

## 📝 Variáveis de Ambiente

### Backend (.env)

```env
DATABASE_URL="URLDoBancoDeDados"

#Para gerar o JWT_SECRET, use o comando "node -e "console.log(require('crypto').randomBytes(32).toString('hex'))""
JWT_SECRET="ChaveSecretaDoJWT"

EMAIL_SERVICE=gmail
EMAIL_USER=EmailDoAdmin
EMAIL_PASSWORD=SenhaDoEmail
EMAIL_FROM_NAME=NomeDoEmail
EMAIL_ADMIN=EmailDoAdmin
FRONTEND_URL=http://localhost:5173
```

## 👥 Integrantes do Projeto

- Reginaldo Ytalo [[@YtalloXD](https://github.com/YtalloXD)]
- Maida Martins [[@Morpheusmmt](https://github.com/Morpheusmmt)]
- Andrey de Almeida [[@Drey-na](https://github.com/Drey-na)]
- Maria Eduarda Sousa [[@MrRobotRock](https://github.com/MrRobotRock)]
- Maria Eduarda Fernandes [[@BabadookHY](https://github.com/BabadookHY)]
- Axiel Ferreira [[@axiel404](https://github.com/axiel404)]
- Ruan Braga [[@ruan0207](https://github.com/ruan0207)]
- Murilo Albuquerque
- Francisco Sales

## 📚 Scripts Disponíveis

### Backend

```bash
npm start              # Inicia o servidor
npm run dev            # Inicia em modo desenvolvimento com nodemon
npx prisma studio     # Abre a interface visual do Prisma
npx prisma migrate dev # Cria e executa novas migrações
```

### Frontend

```bash
npm run dev            # Inicia servidor de desenvolvimento
npm run build          # Cria build para produção
npm run preview        # Visualiza o build de produção localmente
npm run lint           # Executa linter do código
```

## 🐛 Troubleshooting

### Erro de conexão com banco de dados

```
Verifique se o banco de dados está rodando e se a DATABASE_URL está correta no .env
```

### Porta já em uso

```
# Para mudar a porta (Backend)
Edite a variável PORT no .env ou no código

# Para mudar a porta (Frontend - Vite)
npx vite --port 3000
```

### Migrações com erro

```
npx prisma migrate reset  # Reseta o banco e executa todas as migrações novamente
```

**Desenvolvido com ❤️ durante a Imersão Técnica do Programa em Residência TIC-20 – Capacita Brasil / C-Jovem, no final de 2025.**
