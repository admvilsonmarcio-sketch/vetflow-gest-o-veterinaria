# Guia de Início Rápido - VetFlow CRM

Este guia irá ajudá-lo a colocar o sistema VetFlow CRM em funcionamento rapidamente.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js** (v18 ou superior) - [Download](https://nodejs.org/)
- **npm** ou **pnpm** (gerenciador de pacotes)
- **Conta no Supabase** - [Criar conta gratuita](https://supabase.com/)

## 🚀 Passo 1: Configurar o Banco de Dados (Supabase)

1. Acesse [https://supabase.com](https://supabase.com) e crie uma conta
2. Crie um novo projeto
3. Aguarde a criação do banco de dados (leva cerca de 2 minutos)
4. Vá para `Project Settings` > `Database`
5. Copie a **Connection String** (URI) com pooling de conexões
6. Guarde essa string, você precisará dela no próximo passo

## 🔧 Passo 2: Configurar o Backend

```bash
# Navegue até a pasta do backend
cd backend

# Instale as dependências
npm install

# Copie o arquivo de exemplo de variáveis de ambiente
cp .env.example .env
```

Agora edite o arquivo `.env` e configure as seguintes variáveis:

```env
DATABASE_URL="sua-connection-string-do-supabase-aqui"
JWT_SECRET="sua-chave-secreta-super-segura"
JWT_REFRESH_SECRET="outra-chave-secreta-diferente"
```

**Importante**: Use strings aleatórias e seguras para `JWT_SECRET` e `JWT_REFRESH_SECRET` em produção.

Agora execute os comandos para configurar o banco de dados:

```bash
# Gerar o cliente Prisma
npm run prisma:generate

# Aplicar as migrações (criar as tabelas)
npm run prisma:push

# Popular o banco com dados iniciais (roles, admin, serviços, etc)
npx tsx prisma/seed.ts
```

Inicie o servidor backend:

```bash
npm run dev
```

O backend estará rodando em **http://localhost:3000**

## 🎨 Passo 3: Configurar o Frontend

Abra um novo terminal e execute:

```bash
# Navegue até a pasta do frontend
cd frontend

# Instale as dependências
npm install

# Copie o arquivo de variáveis de ambiente
cp .env.example .env
```

O arquivo `.env` já está pré-configurado para se conectar ao backend local. Se necessário, ajuste a URL:

```env
VITE_API_URL=http://localhost:3000/api
```

Inicie o servidor de desenvolvimento:

```bash
npm run dev
```

O frontend estará disponível em **http://localhost:5173**

## 🔐 Passo 4: Fazer Login

Acesse **http://localhost:5173** no seu navegador.

Use as credenciais padrão criadas pelo seed:

- **Email**: `admin@vetflow.com`
- **Senha**: `admin123`

Você será redirecionado para o dashboard administrativo!

## ✅ Próximos Passos

Agora que o sistema está rodando, você pode:

1. **Explorar o Dashboard**: Navegue pelas diferentes seções do sistema
2. **Criar Novos Usuários**: Cadastre veterinários, atendentes e tutores
3. **Cadastrar Pets**: Adicione pets aos tutores
4. **Agendar Consultas**: Crie agendamentos e teste o fluxo completo
5. **Configurar N8n**: Siga a documentação técnica para integrar com N8n

## 🆘 Problemas Comuns

### Erro de conexão com o banco de dados

- Verifique se a `DATABASE_URL` no `.env` está correta
- Certifique-se de estar usando a string com **pooling de conexões** do Supabase

### Erro ao executar migrações

- Tente executar `npm run prisma:push` ao invés de `prisma:migrate` em desenvolvimento
- Verifique se o banco de dados está acessível

### Frontend não conecta ao backend

- Certifique-se de que o backend está rodando em `http://localhost:3000`
- Verifique a variável `VITE_API_URL` no `.env` do frontend
- Limpe o cache do navegador e recarregue a página

## 📚 Documentação Adicional

- **README.md**: Visão geral do projeto
- **DOCUMENTACAO_TECNICA.md**: Detalhes técnicos, API, deploy
- **ANALISE_SISTEMA_ORIGINAL.md**: Análise do sistema PHP original

---

**VetFlow CRM** - O Sistema de Gestão Veterinária mais Poderoso com IA

© 2024 VetFlow. Todos os direitos reservados.

