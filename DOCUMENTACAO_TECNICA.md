# Documentação Técnica - VetFlow CRM

## 1. Estrutura do Banco de Dados (`schema.prisma`)

O schema do banco de dados foi projetado para ser relacional e escalável, utilizando o Prisma como ORM. Abaixo estão as principais tabelas e seus relacionamentos.

### Tabelas Principais

- **User**: Armazena todos os usuários (admin, vet, tutor, attendant). Contém informações de autenticação e perfil básico.
- **Role**: Define os níveis de acesso (admin, vet, tutor, attendant) e suas permissões em formato JSON.
- **Tutor**: Perfil específico para clientes (tutores de pets), ligado a um `User`.
- **Veterinarian**: Perfil para veterinários, com informações como CRMV.
- **Attendant**: Perfil para atendentes.
- **Pet**: Cadastro dos animais, com informações de espécie, raça, idade, etc. Cada pet pertence a um `Tutor`.
- **Appointment**: Agendamentos de consultas, ligando `Tutor`, `Pet` e `Veterinarian`.
- **Consultation**: Registro detalhado de uma consulta, incluindo diagnóstico, tratamento e prescrições.
- **Vaccine**: Histórico de vacinação de cada `Pet`.
- **Invoice**: Faturas geradas para os `Tutor`es.
- **Payment**: Registros de pagamentos associados a uma `Invoice`.
- **Service**: Catálogo de serviços oferecidos pela clínica.
- **Medication**: Catálogo de medicamentos e controle de estoque.
- **Log**: Tabela de auditoria para registrar ações importantes no sistema.

### Relacionamentos Chave

- `User` (1) -> `Role` (1)
- `User` (1) -> `Tutor` (1, opcional)
- `User` (1) -> `Veterinarian` (1, opcional)
- `Tutor` (1) -> `Pet` (N)
- `Tutor` (1) -> `Appointment` (N)
- `Pet` (1) -> `Appointment` (N)
- `Veterinarian` (1) -> `Appointment` (N)
- `Appointment` (1) -> `Consultation` (1, opcional)

## 2. Rotas e Endpoints da API

A API REST foi organizada por recurso, seguindo as melhores práticas. A autenticação é necessária para a maioria dos endpoints.

| Endpoint | Método | Descrição | Acesso |
| :--- | :--- | :--- | :--- |
| `/api/auth/register` | `POST` | Registrar novo usuário | Público |
| `/api/auth/login` | `POST` | Autenticar usuário | Público |
| `/api/auth/profile` | `GET` | Obter perfil do usuário logado | Privado |
| `/api/tutors` | `GET` | Listar todos os tutores | Admin, Vet, Attendant |
| `/api/tutors/:id` | `GET` | Obter um tutor específico | Admin, Vet, Attendant, Tutor (próprio) |
| `/api/pets` | `POST` | Cadastrar novo pet | Admin, Tutor, Attendant |
| `/api/pets` | `GET` | Listar pets (filtro por tutor) | Privado |
| `/api/pets/:id` | `GET` | Obter um pet específico | Privado |
| `/api/appointments` | `POST` | Criar novo agendamento | Admin, Attendant, Tutor |
| `/api/appointments` | `GET` | Listar agendamentos (com filtros) | Privado |
| `/api/appointments/:id` | `GET` | Obter um agendamento específico | Privado |
| `/api/appointments/:id/status` | `PATCH` | Atualizar status do agendamento | Admin, Vet, Attendant |
| `/api/webhooks/n8n/chat` | `POST` | Enviar mensagem para o chat com IA | Privado |

### Webhooks para N8n

Os endpoints abaixo foram criados para receber dados do N8n e para que o VetFlow possa enviar dados para automações.

- `/api/webhooks/n8n/pre-atendimento`
- `/api/webhooks/n8n/consulta`
- `/api/webhooks/n8n/financeiro`
- `/api/webhooks/n8n/marketing`
- `/api/webhooks/n8n/cadastrar-cliente-pet`

## 3. Variáveis de Ambiente (`.env`)

As seguintes variáveis de ambiente são necessárias para a execução do backend. Copie o arquivo `.env.example` e preencha os valores.

- `DATABASE_URL`: String de conexão com o banco de dados PostgreSQL (Supabase).
- `JWT_SECRET`: Chave secreta para assinar os tokens de acesso.
- `JWT_EXPIRES_IN`: Tempo de expiração do token de acesso (ex: `7d`).
- `JWT_REFRESH_SECRET`: Chave secreta para assinar os refresh tokens.
- `JWT_REFRESH_EXPIRES_IN`: Tempo de expiração do refresh token (ex: `30d`).
- `CORS_ORIGIN`: URL do frontend para permitir requisições (ex: `http://localhost:5173`).
- `N8N_WEBHOOK_URL`: URL base dos seus webhooks no N8n.
- `N8N_API_KEY`: Chave de API para autenticar com o N8n.
- `OPENAI_API_KEY`: Chave de API da OpenAI para funcionalidades de IA.

## 4. Instruções para Deploy no Google Cloud Run

O Google Cloud Run é uma excelente opção para fazer o deploy desta aplicação, pois permite escalar a aplicação de forma automática e paga-se apenas pelo uso.

### Pré-requisitos

- Conta no Google Cloud Platform (GCP)
- `gcloud` CLI instalado e configurado
- Código-fonte no GitHub ou outro repositório Git

### Passo a Passo

1.  **Configurar o Supabase**:
    - Certifique-se de que seu projeto Supabase está ativo.
    - Vá para `Project Settings` > `Database` e copie a string de conexão (URI) que usa o pooling de conexões. **É crucial usar a string com pooling para ambientes serverless como o Cloud Run.**

2.  **Criar um `Dockerfile` para o Backend**:
    Na raiz da pasta `backend`, crie um arquivo chamado `Dockerfile`:

    ```dockerfile
    # Estágio 1: Build
    FROM node:18-alpine AS builder
    WORKDIR /app
    COPY package*.json ./
    RUN npm install
    COPY . .
    RUN npm run prisma:generate
    RUN npm run build

    # Estágio 2: Produção
    FROM node:18-alpine
    WORKDIR /app
    COPY --from=builder /app/package*.json ./
    RUN npm install --production
    COPY --from=builder /app/dist ./dist
    COPY --from=builder /app/node_modules/.prisma ./node_modules/.prisma

    EXPOSE 3000
    CMD [ "npm", "start" ]
    ```

3.  **Enviar para o Google Artifact Registry**:
    O Cloud Run utiliza imagens de container. Você pode construir a imagem e enviá-la para o Artifact Registry do GCP.

    ```bash
    # Configure o Docker para autenticar com o GCP
    gcloud auth configure-docker

    # Construa a imagem
    docker build -t us-central1-docker.pkg.dev/seu-projeto-gcp/vetflow/backend:latest .

    # Envie a imagem
    docker push us-central1-docker.pkg.dev/seu-projeto-gcp/vetflow/backend:latest
    ```

4.  **Fazer o Deploy no Cloud Run**:
    Use o `gcloud` CLI para fazer o deploy do serviço.

    ```bash
    gcloud run deploy vetflow-backend \
      --image us-central1-docker.pkg.dev/seu-projeto-gcp/vetflow/backend:latest \
      --platform managed \
      --region us-central1 \
      --allow-unauthenticated \
      --set-env-vars "DATABASE_URL=sua-url-do-supabase-com-pooling" \
      --set-env-vars "JWT_SECRET=sua-chave-secreta-de-producao" \
      # Adicione outras variáveis de ambiente aqui
    ```

5.  **Deploy do Frontend (ex: Vercel, Netlify)**:
    O frontend (React) pode ser facilmente hospedado em plataformas como Vercel ou Netlify, que são otimizadas para aplicações estáticas e JAMstack.

    - Conecte seu repositório Git à plataforma escolhida.
    - Configure o build command para `npm run build` e o diretório de publicação para `dist`.
    - Adicione a variável de ambiente `VITE_API_URL` apontando para a URL do seu backend no Cloud Run.

## 5. Conexão com o N8n

Para que o VetFlow se comunique com o N8n, siga os passos:

1.  **No VetFlow (`.env`)**:
    - `N8N_WEBHOOK_URL`: Coloque a URL base do seu N8n (ex: `https://meu-n8n.com/webhook`).
    - `N8N_API_KEY`: Crie uma API Key no seu N8n e adicione aqui.

2.  **No N8n**:
    - Crie workflows que sejam acionados por Webhooks.
    - Configure os nós de Webhook para os endpoints do VetFlow (ex: `/pre-atendimento`, `/consulta`).
    - Use o nó `HTTP Request` para enviar dados de volta para o VetFlow, usando os endpoints da API (ex: `POST /api/webhooks/n8n/pre-atendimento`).

Isso cria um sistema de comunicação bidirecional, permitindo automações complexas e integração com IA.

