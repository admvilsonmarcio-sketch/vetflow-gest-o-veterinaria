#!/bin/bash

# VetFlow CRM - Script de Deploy Automatizado
# © 2024 VetFlow

set -e

echo "🚀 VetFlow CRM - Deploy Automatizado"
echo "===================================="
echo ""

# Cores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Função para imprimir mensagens coloridas
print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_info() {
    echo -e "ℹ $1"
}

# Verificar se Docker está instalado
if ! command -v docker &> /dev/null; then
    print_error "Docker não está instalado!"
    echo "Instale o Docker primeiro: curl -fsSL https://get.docker.com | sh"
    exit 1
fi

# Verificar se Docker Compose está instalado
if ! command -v docker-compose &> /dev/null; then
    print_error "Docker Compose não está instalado!"
    echo "Instale o Docker Compose primeiro"
    exit 1
fi

print_success "Docker e Docker Compose encontrados"

# Verificar se arquivo .env existe
if [ ! -f .env ]; then
    print_warning "Arquivo .env não encontrado"
    if [ -f .env.production ]; then
        print_info "Copiando .env.production para .env"
        cp .env.production .env
        print_warning "IMPORTANTE: Edite o arquivo .env com suas configurações!"
        echo "Execute: nano .env"
        echo "Depois execute este script novamente"
        exit 1
    else
        print_error "Arquivo .env.production não encontrado!"
        exit 1
    fi
fi

print_success "Arquivo .env encontrado"

# Perguntar se deseja fazer backup
echo ""
read -p "Deseja fazer backup do banco de dados antes de continuar? (s/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Ss]$ ]]; then
    print_info "Criando backup do banco de dados..."
    BACKUP_FILE="backup_$(date +%Y%m%d_%H%M%S).sql"
    docker-compose exec -T postgres pg_dump -U vetflow vetflow > "$BACKUP_FILE" 2>/dev/null || print_warning "Não foi possível criar backup (talvez seja a primeira instalação)"
    if [ -f "$BACKUP_FILE" ]; then
        print_success "Backup criado: $BACKUP_FILE"
    fi
fi

# Parar containers existentes
echo ""
print_info "Parando containers existentes..."
docker-compose down 2>/dev/null || print_warning "Nenhum container para parar"

# Limpar volumes antigos (opcional)
read -p "Deseja limpar volumes antigos? ATENÇÃO: Isso apagará todos os dados! (s/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Ss]$ ]]; then
    print_warning "Removendo volumes..."
    docker-compose down -v
fi

# Construir imagens
echo ""
print_info "Construindo imagens Docker..."
docker-compose build --no-cache

# Iniciar containers
echo ""
print_info "Iniciando containers..."
docker-compose up -d

# Aguardar containers iniciarem
echo ""
print_info "Aguardando containers iniciarem..."
sleep 10

# Verificar status
echo ""
print_info "Verificando status dos containers..."
docker-compose ps

# Verificar saúde dos serviços
echo ""
print_info "Verificando saúde dos serviços..."

# Verificar backend
if curl -s http://localhost:3001/health > /dev/null 2>&1; then
    print_success "Backend está rodando (porta 3001)"
else
    print_error "Backend não está respondendo"
    print_info "Verifique os logs: docker-compose logs backend"
fi

# Verificar frontend
if curl -s http://localhost:80 > /dev/null 2>&1; then
    print_success "Frontend está rodando (porta 80)"
else
    print_error "Frontend não está respondendo"
    print_info "Verifique os logs: docker-compose logs frontend"
fi

# Verificar N8n
if curl -s http://localhost:5678 > /dev/null 2>&1; then
    print_success "N8n está rodando (porta 5678)"
else
    print_warning "N8n não está respondendo (pode estar iniciando)"
fi

# Mostrar informações de acesso
echo ""
echo "=========================================="
echo "✅ Deploy Concluído!"
echo "=========================================="
echo ""
echo "📱 Acessos:"
echo ""
echo "Frontend (Interface):"
echo "  http://localhost"
echo "  http://$(hostname -I | awk '{print $1}')"
echo ""
echo "Backend (API):"
echo "  http://localhost:3001"
echo "  http://$(hostname -I | awk '{print $1}'):3001"
echo ""
echo "N8n (Automações):"
echo "  http://localhost:5678"
echo "  http://$(hostname -I | awk '{print $1}'):5678"
echo ""
echo "🔐 Credenciais de Teste:"
echo ""
echo "Admin:"
echo "  Email: admin@vetflow.com"
echo "  Senha: admin123"
echo ""
echo "Veterinário:"
echo "  Email: veterinario@vetflow.com"
echo "  Senha: vet123"
echo ""
echo "Tutor:"
echo "  Email: tutor@vetflow.com"
echo "  Senha: tutor123"
echo ""
echo "📊 Comandos Úteis:"
echo ""
echo "Ver logs:"
echo "  docker-compose logs -f"
echo ""
echo "Parar sistema:"
echo "  docker-compose stop"
echo ""
echo "Reiniciar sistema:"
echo "  docker-compose restart"
echo ""
echo "Atualizar sistema:"
echo "  git pull && ./deploy.sh"
echo ""
echo "=========================================="
print_success "VetFlow CRM está pronto para uso!"
echo "=========================================="

