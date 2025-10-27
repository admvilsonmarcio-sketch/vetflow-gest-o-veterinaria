# Guia Completo de Deploy VetFlow CRM na VPS

## 📋 Pré-requisitos

Antes de começar, certifique-se de que sua VPS possui:

- **Sistema Operacional**: Ubuntu 20.04+ ou Debian 11+
- **RAM**: Mínimo 2GB (recomendado 4GB)
- **Disco**: Mínimo 20GB de espaço livre
- **CPU**: 2 cores ou mais
- **Acesso**: SSH com usuário sudo

## 🚀 Passo 1: Preparar a VPS

### 1.1 Conectar via SSH

```bash
ssh usuario@seu-ip-vps
```

### 1.2 Atualizar o sistema

```bash
sudo apt update && sudo apt upgrade -y
```

### 1.3 Instalar Docker e Docker Compose

```bash
# Instalar Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Adicionar usuário ao grupo docker
sudo usermod -aG docker $USER

# Instalar Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Verificar instalação
docker --version
docker-compose --version
```

**IMPORTANTE**: Faça logout e login novamente para aplicar as permissões do grupo docker.

### 1.4 Configurar Firewall

```bash
# Permitir SSH
sudo ufw allow 22/tcp

# Permitir HTTP e HTTPS
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp

# Permitir porta do backend (opcional - para acesso direto)
sudo ufw allow 3001/tcp

# Permitir N8n (opcional)
sudo ufw allow 5678/tcp

# Ativar firewall
sudo ufw enable
sudo ufw status
```

## 📦 Passo 2: Enviar Arquivos para a VPS

### Opção A: Usando SCP (do seu computador local)

```bash
# Compactar o projeto
cd /home/ubuntu
tar -czf vetflow.tar.gz vetflow/

# Enviar para VPS
scp vetflow.tar.gz usuario@seu-ip-vps:/home/usuario/

# Na VPS, descompactar
ssh usuario@seu-ip-vps
cd /home/usuario
tar -xzf vetflow.tar.gz
cd vetflow
```

### Opção B: Usando Git (recomendado)

```bash
# Na VPS
cd /home/usuario
git clone https://github.com/seu-usuario/vetflow.git
cd vetflow
```

### Opção C: Usando SFTP

Use um cliente SFTP como FileZilla para transferir a pasta `vetflow` completa.

## ⚙️ Passo 3: Configurar Variáveis de Ambiente

```bash
cd /home/usuario/vetflow

# Copiar arquivo de exemplo
cp .env.production .env

# Editar com suas configurações
nano .env
```

**Configurações obrigatórias no `.env`:**

```env
# Database
POSTGRES_USER=vetflow
POSTGRES_PASSWORD=SuaSenhaSegura123!
POSTGRES_DB=vetflow

# JWT (gere uma chave segura)
JWT_SECRET=sua-chave-super-secreta-min-32-caracteres-aqui

# CORS (seu domínio ou IP)
CORS_ORIGIN=http://seu-dominio.com,http://seu-ip-vps

# N8n
N8N_WEBHOOK_URL=http://seu-dominio.com:5678
N8N_USER=admin
N8N_PASSWORD=SuaSenhaN8n123!
```

**Dica**: Para gerar uma chave JWT segura:
```bash
openssl rand -base64 32
```

## 🐳 Passo 4: Iniciar os Containers

```bash
# Construir e iniciar todos os serviços
docker-compose up -d --build

# Verificar status dos containers
docker-compose ps

# Ver logs em tempo real
docker-compose logs -f

# Ver logs de um serviço específico
docker-compose logs -f backend
docker-compose logs -f frontend
```

## ✅ Passo 5: Verificar Instalação

### 5.1 Verificar containers rodando

```bash
docker-compose ps
```

Você deve ver 4 containers rodando:
- `vetflow-postgres` (banco de dados)
- `vetflow-backend` (API)
- `vetflow-frontend` (interface)
- `vetflow-n8n` (automações)

### 5.2 Testar Backend

```bash
curl http://localhost:3001/health
# Deve retornar: {"status":"ok"}
```

### 5.3 Testar Frontend

Abra no navegador:
```
http://seu-ip-vps
```

### 5.4 Acessar N8n

```
http://seu-ip-vps:5678
```

Login padrão (se não alterou no .env):
- Usuário: `admin`
- Senha: `admin123`

## 🔐 Passo 6: Configurar Domínio e SSL (Opcional mas Recomendado)

### 6.1 Apontar Domínio para VPS

No seu provedor de domínio, crie um registro A:
```
@ → seu-ip-vps
www → seu-ip-vps
api → seu-ip-vps (para backend)
n8n → seu-ip-vps (para N8n)
```

### 6.2 Instalar Certbot (SSL gratuito)

```bash
sudo apt install certbot python3-certbot-nginx -y
```

### 6.3 Configurar Nginx Reverse Proxy

```bash
# Instalar Nginx
sudo apt install nginx -y

# Criar configuração
sudo nano /etc/nginx/sites-available/vetflow
```

Cole a configuração:

```nginx
# Frontend
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;

    location / {
        proxy_pass http://localhost:80;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}

# Backend API
server {
    listen 80;
    server_name api.seu-dominio.com;

    location / {
        proxy_pass http://localhost:3001;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}

# N8n
server {
    listen 80;
    server_name n8n.seu-dominio.com;

    location / {
        proxy_pass http://localhost:5678;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Ativar configuração:

```bash
sudo ln -s /etc/nginx/sites-available/vetflow /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

### 6.4 Obter Certificado SSL

```bash
sudo certbot --nginx -d seu-dominio.com -d www.seu-dominio.com -d api.seu-dominio.com -d n8n.seu-dominio.com
```

## 📊 Passo 7: Acessar o Sistema

### Frontend (Interface do usuário)
```
http://seu-dominio.com
ou
http://seu-ip-vps
```

**Credenciais de teste:**
- Admin: `admin@vetflow.com` / `admin123`
- Veterinário: `veterinario@vetflow.com` / `vet123`
- Tutor: `tutor@vetflow.com` / `tutor123`

### Backend API
```
http://api.seu-dominio.com
ou
http://seu-ip-vps:3001
```

### N8n (Automações)
```
http://n8n.seu-dominio.com
ou
http://seu-ip-vps:5678
```

## 🔧 Comandos Úteis

### Gerenciar Containers

```bash
# Parar todos os containers
docker-compose stop

# Iniciar containers parados
docker-compose start

# Reiniciar containers
docker-compose restart

# Parar e remover containers
docker-compose down

# Ver logs
docker-compose logs -f

# Executar comando dentro do container
docker-compose exec backend sh
docker-compose exec postgres psql -U vetflow -d vetflow
```

### Backup do Banco de Dados

```bash
# Criar backup
docker-compose exec postgres pg_dump -U vetflow vetflow > backup_$(date +%Y%m%d).sql

# Restaurar backup
cat backup_20241026.sql | docker-compose exec -T postgres psql -U vetflow vetflow
```

### Atualizar o Sistema

```bash
# Parar containers
docker-compose down

# Atualizar código (se usando git)
git pull

# Reconstruir e iniciar
docker-compose up -d --build

# Aplicar migrações do banco
docker-compose exec backend npx prisma migrate deploy
```

## 🐛 Troubleshooting

### Problema: Container não inicia

```bash
# Ver logs detalhados
docker-compose logs backend
docker-compose logs frontend
docker-compose logs postgres

# Verificar recursos
docker stats
```

### Problema: Erro de conexão com banco

```bash
# Verificar se postgres está rodando
docker-compose ps postgres

# Testar conexão
docker-compose exec postgres psql -U vetflow -d vetflow -c "SELECT 1;"
```

### Problema: Frontend não carrega

```bash
# Verificar logs do nginx
docker-compose logs frontend

# Reconstruir frontend
docker-compose up -d --build frontend
```

### Problema: Porta já em uso

```bash
# Ver o que está usando a porta
sudo lsof -i :80
sudo lsof -i :3001

# Parar serviço conflitante
sudo systemctl stop apache2  # se Apache estiver rodando
sudo systemctl stop nginx    # se Nginx estiver rodando
```

## 📈 Monitoramento

### Ver uso de recursos

```bash
# Uso de CPU e memória dos containers
docker stats

# Espaço em disco
df -h
docker system df
```

### Logs de produção

```bash
# Últimas 100 linhas
docker-compose logs --tail=100

# Seguir logs em tempo real
docker-compose logs -f backend

# Logs de um período específico
docker-compose logs --since 2024-10-26T10:00:00
```

## 🔒 Segurança

### Checklist de Segurança

- [ ] Alterar todas as senhas padrão no `.env`
- [ ] Configurar SSL/HTTPS com Certbot
- [ ] Configurar firewall (ufw)
- [ ] Desabilitar acesso root via SSH
- [ ] Configurar fail2ban
- [ ] Fazer backups regulares do banco
- [ ] Manter sistema atualizado
- [ ] Usar senhas fortes (mínimo 16 caracteres)
- [ ] Configurar rate limiting no backend
- [ ] Revisar logs regularmente

### Configurar Fail2ban (proteção contra ataques)

```bash
sudo apt install fail2ban -y
sudo systemctl enable fail2ban
sudo systemctl start fail2ban
```

## 📞 Suporte

Em caso de problemas:

1. Verifique os logs: `docker-compose logs -f`
2. Consulte a documentação técnica: `DOCUMENTACAO_TECNICA.md`
3. Verifique o guia de início rápido: `GUIA_INICIO_RAPIDO.md`

---

**VetFlow CRM** - Sistema de Gestão Veterinária com IA

© 2024 VetFlow. Todos os direitos reservados.

