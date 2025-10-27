# Webhooks N8n - VetFlow CRM

## 📡 Documentação de Integração

Este documento descreve todos os webhooks disponíveis para integração com N8n e automações externas.

## 🔐 Autenticação

Todos os webhooks requerem autenticação via header `x-api-key`:

```http
x-api-key: your-webhook-secret-key
```

Configure a chave no arquivo `.env`:
```env
N8N_WEBHOOK_KEY=your-webhook-secret-key-change-me
```

## 📋 Webhooks Disponíveis

### 1. Webhook Genérico N8n

**Endpoint:** `POST /api/webhooks/n8n`

**Descrição:** Recebe dados de workflows do N8n

**Headers:**
```http
Content-Type: application/json
x-api-key: your-webhook-secret-key
```

**Body (exemplo):**
```json
{
  "tipo": "mensagem",
  "cliente_id": 123,
  "pet_id": 456,
  "mensagem": "Olá, gostaria de agendar uma consulta",
  "metadata": {
    "origem": "whatsapp",
    "telefone": "+5511999999999"
  }
}
```

**Resposta:**
```json
{
  "status": "recebido",
  "id": 789,
  "timestamp": "2024-10-26T21:00:00Z"
}
```

---

### 2. Webhook de Agendamento

**Endpoint:** `POST /api/webhooks/n8n/agendamento`

**Descrição:** Cria ou atualiza agendamentos de consultas

**Body:**
```json
{
  "acao": "criar",
  "pet_id": 456,
  "veterinario_id": 10,
  "data_consulta": "2024-11-01T14:00:00Z",
  "tipo": "consulta",
  "motivo": "Vacinação anual"
}
```

**Ações disponíveis:**
- `criar` - Cria novo agendamento
- `atualizar` - Atualiza agendamento existente
- `cancelar` - Cancela agendamento

---

### 3. Webhook de Mensagens (Chat IA)

**Endpoint:** `POST /api/webhooks/n8n/mensagem`

**Descrição:** Processa mensagens do chat com IA

**Body:**
```json
{
  "cliente_id": 123,
  "pet_id": 456,
  "mensagem": "Meu cachorro está com febre, o que devo fazer?",
  "origem": "whatsapp"
}
```

**Resposta:**
```json
{
  "status": "processado",
  "resposta": "Recomendo trazer seu pet para avaliação. Vou verificar horários disponíveis...",
  "sugestoes": [
    "Agendar consulta",
    "Falar com veterinário"
  ]
}
```

---

### 4. Webhook de Lembretes

**Endpoint:** `POST /api/webhooks/n8n/lembrete`

**Descrição:** Envia lembretes de consultas e vacinas

**Body:**
```json
{
  "tipo": "consulta",
  "cliente_id": 123,
  "pet_id": 456,
  "data": "2024-11-01T14:00:00Z",
  "canal": "whatsapp",
  "mensagem_personalizada": "Olá! Lembrete da consulta do Rex amanhã às 14h."
}
```

---

### 5. Webhook de Notificações

**Endpoint:** `POST /api/webhooks/n8n/notificacao`

**Descrição:** Envia notificações para clientes

**Body:**
```json
{
  "cliente_id": 123,
  "tipo": "vacina_vencendo",
  "titulo": "Vacina V10 vencendo",
  "mensagem": "A vacina V10 do Rex vence em 7 dias. Agende já!",
  "prioridade": "alta"
}
```

---

### 6. Webhook de Pagamentos

**Endpoint:** `POST /api/webhooks/n8n/pagamento`

**Descrição:** Processa notificações de pagamento

**Body:**
```json
{
  "consulta_id": 789,
  "cliente_id": 123,
  "valor": 150.00,
  "metodo_pagamento": "pix",
  "status": "aprovado",
  "transaction_id": "TXN123456"
}
```

---

## 🔄 Fluxos N8n Recomendados

### Fluxo 1: Chat com IA (WhatsApp)

```
WhatsApp Trigger → 
Webhook VetFlow → 
OpenAI/Gemini → 
Responder WhatsApp → 
Salvar no VetFlow
```

### Fluxo 2: Lembretes Automáticos

```
Cron (diário) → 
Buscar consultas próximas (API VetFlow) → 
Filtrar (24h antes) → 
Enviar WhatsApp → 
Webhook confirmação
```

### Fluxo 3: Pós-Consulta

```
Webhook (consulta finalizada) → 
Aguardar 24h → 
Enviar pesquisa satisfação → 
Salvar feedback → 
Notificar equipe
```

### Fluxo 4: Vacinas Vencendo

```
Cron (semanal) → 
Buscar vacinas vencendo → 
Agrupar por cliente → 
Enviar lembrete WhatsApp → 
Oferecer agendamento
```

---

## 🧪 Testando Webhooks

### Com cURL:

```bash
curl -X POST http://localhost:3001/api/webhooks/n8n \
  -H "Content-Type: application/json" \
  -H "x-api-key: your-webhook-secret-key" \
  -d '{
    "tipo": "mensagem",
    "cliente_id": 1,
    "mensagem": "Teste de webhook"
  }'
```

### Com Postman:

1. Criar nova requisição POST
2. URL: `http://localhost:3001/api/webhooks/n8n`
3. Headers:
   - `Content-Type: application/json`
   - `x-api-key: your-webhook-secret-key`
4. Body (raw JSON): Cole o exemplo acima

### Com N8n:

1. Criar novo workflow
2. Adicionar node "Webhook"
3. Configurar:
   - Method: POST
   - Path: `/webhook/vetflow`
   - Authentication: Header Auth
   - Header Name: `x-api-key`
4. Adicionar node "HTTP Request"
5. Configurar:
   - Method: POST
   - URL: `http://app:3001/api/webhooks/n8n`
   - Headers: `x-api-key: ${$env.N8N_WEBHOOK_KEY}`

---

## 📊 Monitoramento

### Logs de Webhooks

Todos os webhooks são registrados na tabela `logs`:

```sql
SELECT * FROM logs 
WHERE acao LIKE 'webhook%' 
ORDER BY criado_em DESC 
LIMIT 100;
```

### Métricas

- Total de webhooks recebidos
- Taxa de sucesso/erro
- Tempo médio de processamento
- Webhooks por tipo

---

## 🚨 Tratamento de Erros

### Códigos de Status:

- `200` - Sucesso
- `400` - Requisição inválida
- `401` - Não autorizado (chave API inválida)
- `404` - Endpoint não encontrado
- `500` - Erro interno do servidor

### Exemplo de Erro:

```json
{
  "erro": "Não autorizado",
  "detalhe": "Chave API inválida ou ausente",
  "codigo": "AUTH_ERROR"
}
```

---

## 🔒 Segurança

### Boas Práticas:

1. ✅ Sempre use HTTPS em produção
2. ✅ Mantenha a chave API secreta
3. ✅ Valide todos os dados recebidos
4. ✅ Implemente rate limiting
5. ✅ Registre todas as requisições
6. ✅ Use IPs permitidos (whitelist)
7. ✅ Monitore tentativas de acesso não autorizado

### Rate Limiting:

- 100 requisições por 15 minutos por IP
- Configurável em `.env`:

```env
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

---

## 📞 Suporte

Para dúvidas sobre webhooks:
- Email: dev@vetflow.com
- Documentação: https://docs.vetflow.com/webhooks
- GitHub Issues: https://github.com/vetflow/crm/issues

---

**VetFlow CRM** - © 2024 VetFlow. Todos os direitos reservados.

