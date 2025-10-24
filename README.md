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
- **Autenticação de Rotas**
- Proteção de rotas privadas

## Login - Mobile
<img width="510" height="936" alt="Screenshot 2025-10-24 at 00 49 46" src="https://github.com/user-attachments/assets/59e3772a-9f19-46cf-bd89-67ad20070563" />

## Login - Desktop
<img width="2560" height="1080" alt="Screenshot 2025-10-24 at 15 20 12" src="https://github.com/user-attachments/assets/92951ac6-fd20-4ff9-b4ee-8d9a2efa1fd8" />

## Criar conta - Mobile
<img width="524" height="926" alt="Screenshot 2025-10-24 at 00 50 20" src="https://github.com/user-attachments/assets/89f9220c-22e6-4b7f-a00a-bf07ed9c0a58" />

## Criar conta - Desktop
<img width="2560" height="1080" alt="Screenshot 2025-10-24 at 15 20 21" src="https://github.com/user-attachments/assets/0ad834f4-700e-45ca-8ed1-9c92e3665412" />

## Reset de senha - Mobile
<img width="540" height="930" alt="Screenshot 2025-10-24 at 00 50 08" src="https://github.com/user-attachments/assets/5419755a-f143-41cb-8852-5533d7ad0be4" />

## Reset de senha - Desktop
<img width="2560" height="1080" alt="Screenshot 2025-10-24 at 15 20 34" src="https://github.com/user-attachments/assets/2dd9ba02-6053-4f71-a7de-7e4bb17b6cbe" />


### 🎥 Gerenciamento de Filmes
- **Criar Filmes** - Adicionar novos filmes com todos os detalhes
- **Editar Filmes** - Modificar informações de filmes existentes
- **Listar Filmes** - Visualização em grid com paginação e filtros
- **Visualizar Detalhes** - Página dedicada com informações completas
- **Excluir Filmes** - Remoção com confirmação no modal

## Listagem de filmes - Mobile
<img width="524" height="926" alt="Screenshot 2025-10-24 at 00 51 39" src="https://github.com/user-attachments/assets/06240cde-01d2-4677-afec-4c28a5c14bc8" />

## Listagem de filmes - Desktop
<img width="2560" height="1080" alt="Screenshot 2025-10-24 at 15 20 57" src="https://github.com/user-attachments/assets/0ca38f4c-105a-45b9-a6c4-87dcd79b59f2" />

## Drawer para criação de filmes - Mobile
<img width="476" height="917" alt="Screenshot 2025-10-24 at 00 57 04" src="https://github.com/user-attachments/assets/b0b9022f-1493-40ad-bebf-0c1531e284a2" />

## Drawer para criação de filmes - Desktop
<img width="2560" height="1080" alt="Screenshot 2025-10-24 at 15 21 21" src="https://github.com/user-attachments/assets/091139b0-b955-4e98-a15d-a374aa39482b" />

## Drawer com informações dos filmes e o preview da imagem
<img width="1438" height="898" alt="Screenshot 2025-10-24 at 18 21 07" src="https://github.com/user-attachments/assets/f2426ae4-db6f-4018-8c64-e21253260474" />

## Detalhes do filme - Mobile
<img width="495" height="922" alt="Screenshot 2025-10-24 at 17 11 36" src="https://github.com/user-attachments/assets/c74c5b93-970a-4c4b-843a-42ea5d211989" />

## Detalhes do filme - Desktop
<img width="2560" height="1080" alt="Screenshot 2025-10-24 at 15 21 38" src="https://github.com/user-attachments/assets/b2e88f02-3064-4244-a517-fe4ceb0471ef" />

## Modal de confirmar a exclusão do filme
<img width="2560" height="1080" alt="Screenshot 2025-10-24 at 15 22 36" src="https://github.com/user-attachments/assets/623ea69e-03fa-453c-aad5-96b051fc794a" />



### 🔍 Filtros Avançados
- **Filtro por Gênero** - Ação, Comédia, Drama, Terror, etc.
- **Filtro por Duração** - Diferentes faixas de tempo
- **Filtro por Idioma** - Português, Inglês, Espanhol.
- **Filtro por Data** - Período de lançamento, podendo escolher um range por data inicial e final.

## Modal de filtros
<img width="470" height="930" alt="Screenshot 2025-10-24 at 11 22 23" src="https://github.com/user-attachments/assets/9728a95b-512c-4212-bf1a-9ffb286ac62a" />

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

## 🙏 Agradecimentos

Agradeço à **Cubos Tecnologia** pela oportunidade de participar deste processo seletivo e pela chance de demonstrar minhas habilidades técnicas através deste projeto.

Att,
Danilo Vieira Barros
