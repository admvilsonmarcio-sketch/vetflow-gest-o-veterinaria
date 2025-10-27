# 🚀 Deploy Rápido - VetFlow CRM

## Opção 1: Deploy Automatizado (Recomendado)

```bash
# 1. Configurar variáveis de ambiente
cp .env.production .env
nano .env  # Edite com suas configurações

# 2. Executar script de deploy
./deploy.sh
```

Pronto! O sistema estará rodando em:
- Frontend: http://seu-ip
- Backend: http://seu-ip:3001
- N8n: http://seu-ip:5678

## Opção 2: Deploy Manual

```bash
# 1. Configurar .env
cp .env.production .env
nano .env

# 2. Iniciar containers
docker-compose up -d --build

# 3. Verificar status
docker-compose ps
docker-compose logs -f
```

## Credenciais Padrão

**Admin:**
- Email: admin@vetflow.com
- Senha: admin123

**Veterinário:**
- Email: veterinario@vetflow.com
- Senha: vet123

**Tutor:**
- Email: tutor@vetflow.com
- Senha: tutor123

## Comandos Úteis

```bash
# Ver logs
docker-compose logs -f

# Parar sistema
docker-compose stop

# Reiniciar
docker-compose restart

# Atualizar
git pull && docker-compose up -d --build

# Backup do banco
docker-compose exec postgres pg_dump -U vetflow vetflow > backup.sql
```

## Requisitos Mínimos VPS

- Ubuntu 20.04+
- 2GB RAM (4GB recomendado)
- 20GB disco
- Docker + Docker Compose

## Documentação Completa

Ver arquivo: **GUIA_DEPLOY_VPS.md**

