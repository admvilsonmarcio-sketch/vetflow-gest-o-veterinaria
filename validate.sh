#!/bin/bash

# VetFlow CRM - Script de Validação
# © 2024 VetFlow

set -e

echo "🔍 VetFlow CRM - Validação do Sistema"
echo "======================================"
echo ""

# Cores
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m'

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

# Contador de erros
ERRORS=0

# ==========================================
# 1. Verificar Arquivos Essenciais
# ==========================================
echo "1. Verificando arquivos essenciais..."

files=(
    "backend/package.json"
    "backend/Dockerfile"
    "backend/.env.example"
    "backend/prisma/schema.prisma"
    "frontend/package.json"
    "frontend/Dockerfile"
    "docker-compose.yml"
    "docker-compose.prod.yml"
    "deploy/nginx/conf.d/vetflow.conf"
    "deploy/db/init.sql"
)

for file in "${files[@]}"; do
    if [ -f "$file" ]; then
        print_success "$file existe"
    else
        print_error "$file NÃO encontrado"
        ((ERRORS++))
    fi
done

echo ""

# ==========================================
# 2. Verificar Variáveis de Ambiente
# ==========================================
echo "2. Verificando variáveis de ambiente..."

if [ -f "backend/.env" ]; then
    print_success "Arquivo .env encontrado"
    
    required_vars=(
        "DATABASE_URL"
        "JWT_SECRET"
        "PORT"
    )
    
    for var in "${required_vars[@]}"; do
        if grep -q "^${var}=" backend/.env; then
            print_success "Variável $var definida"
        else
            print_error "Variável $var NÃO definida"
            ((ERRORS++))
        fi
    done
else
    print_warning "Arquivo .env não encontrado (use .env.example como base)"
fi

echo ""

# ==========================================
# 3. Verificar Dependências
# ==========================================
echo "3. Verificando dependências..."

# Docker
if command -v docker &> /dev/null; then
    print_success "Docker instalado ($(docker --version))"
else
    print_error "Docker NÃO instalado"
    ((ERRORS++))
fi

# Docker Compose
if command -v docker-compose &> /dev/null; then
    print_success "Docker Compose instalado ($(docker-compose --version))"
else
    print_error "Docker Compose NÃO instalado"
    ((ERRORS++))
fi

# Node.js
if command -v node &> /dev/null; then
    print_success "Node.js instalado ($(node --version))"
else
    print_warning "Node.js não instalado (necessário para desenvolvimento local)"
fi

echo ""

# ==========================================
# 4. Validar Sintaxe de Arquivos
# ==========================================
echo "4. Validando sintaxe de arquivos..."

# Validar docker-compose.yml
if docker-compose -f docker-compose.yml config > /dev/null 2>&1; then
    print_success "docker-compose.yml válido"
else
    print_error "docker-compose.yml inválido"
    ((ERRORS++))
fi

# Validar docker-compose.prod.yml
if docker-compose -f docker-compose.prod.yml config > /dev/null 2>&1; then
    print_success "docker-compose.prod.yml válido"
else
    print_error "docker-compose.prod.yml inválido"
    ((ERRORS++))
fi

# Validar nginx.conf
if command -v nginx &> /dev/null; then
    if nginx -t -c deploy/nginx/conf.d/vetflow.conf > /dev/null 2>&1; then
        print_success "nginx.conf válido"
    else
        print_warning "nginx.conf pode ter problemas (nginx não configurado)"
    fi
fi

echo ""

# ==========================================
# 5. Testar Build (opcional)
# ==========================================
echo "5. Testando build dos containers..."

read -p "Deseja testar o build dos containers? (s/N): " -n 1 -r
echo
if [[ $REPLY =~ ^[Ss]$ ]]; then
    print_info "Testando build do backend..."
    if docker build -t vetflow-backend:test ./backend > /dev/null 2>&1; then
        print_success "Build do backend OK"
    else
        print_error "Build do backend FALHOU"
        ((ERRORS++))
    fi
    
    print_info "Testando build do frontend..."
    if docker build -t vetflow-frontend:test ./frontend > /dev/null 2>&1; then
        print_success "Build do frontend OK"
    else
        print_error "Build do frontend FALHOU"
        ((ERRORS++))
    fi
fi

echo ""

# ==========================================
# 6. Verificar Portas Disponíveis
# ==========================================
echo "6. Verificando portas disponíveis..."

ports=(80 443 3001 5432 5678)

for port in "${ports[@]}"; do
    if lsof -Pi :$port -sTCP:LISTEN -t >/dev/null 2>&1; then
        print_warning "Porta $port já está em uso"
    else
        print_success "Porta $port disponível"
    fi
done

echo ""

# ==========================================
# 7. Verificar Espaço em Disco
# ==========================================
echo "7. Verificando espaço em disco..."

available_space=$(df -h . | awk 'NR==2 {print $4}')
print_info "Espaço disponível: $available_space"

if [ $(df . | awk 'NR==2 {print $4}') -lt 5000000 ]; then
    print_warning "Menos de 5GB disponível"
else
    print_success "Espaço em disco suficiente"
fi

echo ""

# ==========================================
# Resumo Final
# ==========================================
echo "=========================================="
if [ $ERRORS -eq 0 ]; then
    print_success "Validação concluída com SUCESSO!"
    echo ""
    echo "✅ Sistema pronto para deploy"
    echo ""
    echo "Próximos passos:"
    echo "1. Configure o arquivo .env (se ainda não fez)"
    echo "2. Execute: ./deploy.sh"
    echo "3. Acesse: http://localhost"
else
    print_error "Validação concluída com $ERRORS erro(s)"
    echo ""
    echo "❌ Corrija os erros antes de fazer deploy"
    echo ""
    echo "Consulte a documentação:"
    echo "- GUIA_INICIO_RAPIDO.md"
    echo "- GUIA_DEPLOY_VPS.md"
    exit 1
fi
echo "=========================================="

