# ============================================================================
# DOCKERFILE - E-Commerce Shop MVP
# ============================================================================
# 
# Este Dockerfile implementa um build multi-stage para otimizar o tamanho
# da imagem final. A aplicação React é compilada em um estágio de build
# e depois servida por um servidor Node.js leve.
#
# Build: docker build -t ecommerce-shop:latest .
# Run:   docker run -p 3000:3000 ecommerce-shop:latest
#

# ============================================================================
# ESTÁGIO 1: Build
# ============================================================================
# Instala dependências e compila a aplicação React + TailwindCSS

FROM node:22-alpine AS builder

WORKDIR /app

# Copia package.json e lock file
COPY package.json pnpm-lock.yaml ./

# Instala dependências
RUN npm install -g pnpm && pnpm install --frozen-lockfile

# Copia código-fonte
COPY . .

# Compila a aplicação
RUN pnpm build

# ============================================================================
# ESTÁGIO 2: Runtime
# ============================================================================
# Imagem final leve com apenas os arquivos necessários

FROM node:22-alpine

WORKDIR /app

# Define variáveis de ambiente
ENV NODE_ENV=production
ENV PORT=3000

# Copia apenas os arquivos compilados do estágio anterior
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Expõe a porta
EXPOSE 3000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:3000', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Comando de inicialização
CMD ["node", "dist/index.js"]
