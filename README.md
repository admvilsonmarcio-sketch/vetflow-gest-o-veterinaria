'''
# VetFlow CRM - Sistema de Gestão Veterinária

![VetFlow](https://img.shields.io/badge/VetFlow-CRM-blue?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0iY3VycmVudENvbG9yIj48cGF0aCBkPSJNMTIgMkM2LjQ4IDIgMiA2LjQ4IDIgMTJzNC40OCAxMCAxMCAxMCAxMC00LjQ4IDEwLTEwUzE3LjUyIDIgMTIgMnpNMTIgMjBDNy41OSAyMCA0IDE2LjQxIDQgMTJTNy41OSAgNCAxMiA0czggMy41OSA4IDggLTMuNTkgOCAtOCA4em0tMSAtaDR2LTJoNHYyem0yIDBoMnYtMmgtMnYyem0tNCAwSDEzdi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC0ydi0yaC_)

O VetFlow é o sistema de CRM mais poderoso e fácil de usar para gestão de clínicas veterinárias. Desenvolvido com tecnologias de ponta, o VetFlow combina automações inteligentes com IA, interface intuitiva e arquitetura de alta performance. Construído com Node.js, React, Supabase (PostgreSQL), Prisma, N8n e integrações avançadas de Inteligência Artificial.

## 🚀 Visão Geral da Arquitetura

O sistema é dividido em duas partes principais: o **backend** e o **frontend**.

- **Backend**: Desenvolvido em **Node.js** com **Express** e **TypeScript**. Utiliza o **Prisma** como ORM para se comunicar com o banco de dados **PostgreSQL** gerenciado pelo **Supabase**. A autenticação é feita com **JWT** e há integrações com **N8n** via webhooks para automações e funcionalidades de IA.

- **Frontend**: Uma SPA (Single Page Application) moderna construída com **React** e **TypeScript**, utilizando **Vite** como build tool. A interface é estilizada com **Tailwind CSS** e a gestão de estado é feita com **Zustand**.

| Tecnologia | Propósito |
| :--- | :--- |
| **Node.js** | Ambiente de execução do backend |
| **Express** | Framework web para o backend |
| **TypeScript** | Superset do JavaScript para tipagem estática |
| **Prisma** | ORM para acesso ao banco de dados |
| **Supabase** | Plataforma BaaS com banco de dados PostgreSQL |
| **React** | Biblioteca para construção de interfaces de usuário |
| **Tailwind CSS** | Framework CSS utility-first |
| **Vite** | Build tool para o frontend |
| **Zustand** | Gerenciador de estado para React |
| **N8n** | Plataforma de automação de workflows |
| **JWT** | Padrão para autenticação e autorização |

## ✨ Funcionalidades Principais

### CRM Administrativo (Dashboard)

- **Gestão Completa**: Cadastro e gerenciamento de clientes (tutores), pets, veterinários e atendentes.
- **Histórico Médico Unificado**: Acesso rápido a todo o histórico de consultas, vacinas, cirurgias, exames e retornos.
- **Controle de Atendimento**: Acompanhamento do pet em todas as etapas: pré-atendimento, em consulta, pós-consulta e retorno.
- **Faturamento e Pagamentos**: Gestão de faturas, pagamentos e convênios.
- **Dashboard Analítico**: Métricas e gráficos sobre consultas, receita, convênios e outros indicadores chave.

### Portal do Tutor (Cliente)

- **Acesso Seguro**: Login individual para cada tutor.
- **Saúde do Pet na Mão**: Visualização do histórico completo de consultas e vacinas.
- **Agenda**: Acompanhamento de próximas consultas e retornos.
- **Comunicação Direta**: Chat com a clínica, potencializado por IA/N8n.
- **Notificações**: Alertas sobre vacinas, consultas futuras e outros lembretes importantes.

## 🛠️ Como Executar o Projeto Localmente

### Pré-requisitos

- Node.js (v18 ou superior)
- npm ou pnpm
- Docker (opcional, para banco de dados)
- Uma conta no Supabase (para o banco de dados PostgreSQL)

### 1. Configuração do Backend

```bash
# Navegue até a pasta do backend
cd backend

# Instale as dependências
npm install

# Copie o arquivo de variáveis de ambiente
cp .env.example .env
```

Agora, edite o arquivo `.env` e preencha as variáveis, principalmente a `DATABASE_URL` do seu projeto Supabase.

```bash
# Gere o cliente Prisma
npm run prisma:generate

# Aplique as migrações e popule o banco com dados iniciais
npm run prisma:migrate

# Inicie o servidor de desenvolvimento
npm run dev
```

O servidor backend estará rodando em `http://localhost:3000`.

### 2. Configuração do Frontend

```bash
# Navegue até a pasta do frontend
cd ../frontend

# Instale as dependências
npm install

# Copie o arquivo de variáveis de ambiente
cp .env.example .env
```

O arquivo `.env` já vem pré-configurado para se conectar ao backend local. Se o seu backend estiver em uma porta diferente, ajuste a variável `VITE_API_URL`.

```bash
# Inicie o servidor de desenvolvimento
npm run dev
```

O frontend estará disponível em `http://localhost:5173`.

### Credenciais de Teste

- **Email**: `admin@vetflow.com`
- **Senha**: `admin123`

## 📂 Estrutura de Diretórios

O projeto é organizado em uma estrutura monorepo, com pastas separadas para o backend e o frontend, facilitando a manutenção e o desenvolvimento.

```
vetflow/
├── backend/
│   ├── prisma/             # Schema e migrações do banco de dados
│   ├── src/
│   │   ├── config/       # Configurações (DB, etc)
│   │   ├── controllers/  # Lógica de requisição/resposta
│   │   ├── middlewares/  # Middlewares (auth, validation, error)
│   │   ├── routes/       # Definição de rotas da API
│   │   ├── services/     # Lógica de negócio
│   │   ├── types/        # Tipos e interfaces TypeScript
│   │   ├── utils/        # Funções utilitárias (JWT, hash)
│   │   └── webhooks/     # Controllers para webhooks (N8n)
│   └── server.ts         # Ponto de entrada do servidor Express
├── frontend/
│   ├── src/
│   │   ├── assets/       # Imagens, fontes, etc
│   │   ├── components/   # Componentes React reutilizáveis
│   │   ├── contexts/     # Contextos React
│   │   ├── hooks/        # Hooks customizados
│   │   ├── pages/        # Páginas da aplicação (Admin, Tutor)
│   │   ├── services/     # Lógica de chamada à API
│   │   ├── stores/       # Stores de estado (Zustand)
│   │   └── types/        # Tipos e interfaces TypeScript
│   └── App.tsx           # Componente principal e roteamento
└── README.md             # Este arquivo
```

Para mais detalhes sobre a API, banco de dados e deploy, consulte a documentação específica na pasta `docs`.

---

**VetFlow CRM** - Sistema de Gestão Veterinária com IA

© 2024 VetFlow. Todos os direitos reservados.
'''
