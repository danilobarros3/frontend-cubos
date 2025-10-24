# 🎬 Frontend Cubos - Sistema de Gerenciamento de Filmes

Uma aplicação web para gerenciamento de filmes desenvolvida com React, TypeScript e Vite, oferecendo uma interface com funcionalidades para criar, editar, visualizar e gerenciar filmes com autenticação completa.

## 🚀 Tecnologias Utilizadas

- **React** 
- **TypeScript**
- **Tailwind**
- **Shadcn/ui**
- **React Router**
- **Formik + Yup**
- **Axios**
- **Lucide React**
- **Sonner**

## 📋 Funcionalidades

### 🔐 Autenticação
- **Login** - Autenticação com email e senha
- **Criar Conta** - Registro de novos usuários
- **Esqueci Minha Senha** - Recuperação de senha via email
- **Autenticação de Rotas** - Proteção de rotas privadas

### 🎥 Gerenciamento de Filmes
- **Criar Filmes** - Adicionar novos filmes com todos os detalhes
- **Editar Filmes** - Modificar informações de filmes existentes
- **Listar Filmes** - Visualização em grid com paginação e filtros
- **Visualizar Detalhes** - Página dedicada com informações completas
- **Excluir Filmes** - Remoção com confirmação no modal

### 🔍 Filtros Avançados
- **Filtro por Gênero** - Ação, Comédia, Drama, Terror, etc.
- **Filtro por Duração** - Diferentes faixas de tempo
- **Filtro por Idioma** - Português, Inglês, Espanhol.
- **Filtro por Data** - Período de lançamento, podendo escolher um range por data inicial e final.

### 📸 Upload de Imagens
- **Integração com Amazon S3** - Armazenamento seguro de imagens
- **Preview de Imagens** - Visualização antes do upload
- **Validação de Arquivos** - Tipos e tamanhos permitidos


## 🏗️ Estrutura do Projeto

```
src/
├── components/           # Componentes reutilizáveis
│   ├── ui/              # Componentes base do Shadcn/ui
│   ├── BackgroundWrapper/
│   ├── CardMovie/
│   ├── CreateMovieDrawer/
│   ├── DeleteMovieModal/
│   ├── FiltersModal/
│   ├── Footer/
│   ├── ForgotPasswordModal/
│   ├── Header/
│   └── Pagination/
├── pages/               # Páginas da aplicação
│   ├── Home/
│   ├── Login/
│   ├── MovieDetails/
│   └── RegisterAccount/
├── router/              # Configuração de rotas
│   ├── private-route.tsx
│   └── routes.tsx
├── schemas/             # Schemas de validação (Yup)
│   ├── create-movie.schema.ts
│   ├── forgot-password.schema.ts
│   ├── login.schema.ts
│   └── register-account.schema.ts
├── services/            # Serviços e APIs
│   └── api.ts
├── types/               # Definições de tipos TypeScript
│   ├── login-types.ts
│   ├── movie-types.ts
│   └── register-account-types.ts
├── utils/               # Utilitários
│   ├── masks.ts
│   ├── movie-options.ts
│   ├── shad-cn.ts
│   └── translate-enums.ts
├── assets/              # Imagens e recursos estáticos
├── App.tsx             
├── main.tsx             
└── index.css          
```

## 🛠️ Instalação e Configuração

### Pré-requisitos
- **Node.js**: Versão 20.19+ ou 22.12+
- **npm**: Gerenciador de pacotes

### Passos para Instalação

1. **Clone o repositório**
```bash
git clone https://github.com/danilobarros3/frontend-cubos
cd frontend-cubos
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure as variáveis de ambiente**
Crie um arquivo `.env` na raiz do projeto:
```env
VITE_API_URL=http://localhost:3334
```

4. **Inicie o servidor de desenvolvimento**
```bash
npm run dev
```

## 🔧 Configuração da API

A aplicação se conecta com uma API NestJS através do arquivo `src/services/api.ts`. A configuração inclui:

- **Interceptadores de Request**: Adiciona automaticamente o token de autenticação
- **Interceptadores de Response**: Gerencia redirecionamentos em caso de erro 401
- **Base URL**: Configurável via variável de ambiente


## 🔐 Autenticação

O sistema implementa autenticação JWT com:
- **Login**: Validação de credenciais
- **Registro**: Criação de nova conta
- **Recuperação**: Reset de senha via email
- **Proteção de Rotas**: Middleware para rotas privadas
- **Local Storage**: Token armazenado no localStorage

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Desenvolvedor

**Danilo Barros** - Desenvolvedor Fullstack

## 🙏 Agradecimentos

Agradeço à **Cubos Academy** pela oportunidade de participar deste processo seletivo e pela chance de demonstrar minhas habilidades técnicas através deste projeto.