# ==========================================
# Build Stage
# ==========================================
FROM node:20-alpine AS build

WORKDIR /app

# Definir ambiente de produção
ENV NODE_ENV=production

# Instalar dependências do sistema necessárias
RUN apk add --no-cache python3 make g++

# Copiar arquivos de dependências
COPY package*.json ./
COPY prisma ./prisma/

# Instalar dependências
RUN npm ci --silent

# Copiar código fonte
COPY . .

# Gerar Prisma Client
RUN npx prisma generate

# Build TypeScript (se existir)
RUN npm run build --if-present || echo "No build script found"

# ==========================================
# Runtime Stage
# ==========================================
FROM node:20-alpine AS runtime

WORKDIR /app

# Definir ambiente de produção
ENV NODE_ENV=production

# Instalar curl para healthcheck
RUN apk add --no-cache curl

# Copiar package files
COPY --from=build /app/package*.json ./

# Copiar prisma schema
COPY --from=build /app/prisma ./prisma/

# Copiar node_modules (incluindo Prisma Client)
COPY --from=build /app/node_modules ./node_modules

# Copiar código compilado (ou fonte se não houver build)
COPY --from=build /app/dist ./dist 2>/dev/null || COPY --from=build /app/src ./src

# Criar usuário não-root para segurança
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

# Criar diretórios necessários
RUN mkdir -p uploads logs && chown -R appuser:appgroup /app

# Mudar para usuário não-root
USER appuser

# Expor porta
EXPOSE 3001

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD curl -f http://localhost:3001/health || exit 1

# Comando de inicialização
# Tenta usar dist/server.js, se não existir usa src/server.js
CMD ["sh", "-c", "if [ -f dist/server.js ]; then node dist/server.js; else node src/server.js; fi"]

