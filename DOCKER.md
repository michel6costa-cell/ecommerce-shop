# Docker - E-Commerce Shop MVP

## Visão Geral

Este documento descreve como construir, executar e gerenciar a aplicação E-Commerce Shop usando Docker.

## Pré-requisitos

- Docker 20.10+
- Docker Compose 2.0+
- Git

## Construindo a Imagem Docker

### Build Local

```bash
# Navegar até o diretório do projeto
cd ecommerce-shop

# Construir a imagem
docker build -t ecommerce-shop:latest .

# Verificar a imagem
docker images | grep ecommerce-shop
```

### Build com Tag Customizada

```bash
docker build -t ecommerce-shop:1.0.0 .
docker build -t seu-usuario/ecommerce-shop:latest .
```

## Executando com Docker

### Modo Standalone (sem Docker Compose)

```bash
# Executar o container
docker run -p 3000:3000 ecommerce-shop:latest

# Executar em background
docker run -d -p 3000:3000 --name ecommerce-app ecommerce-shop:latest

# Parar o container
docker stop ecommerce-app

# Remover o container
docker rm ecommerce-app
```

### Com Variáveis de Ambiente

```bash
docker run -p 3000:3000 \
  -e NODE_ENV=production \
  -e PORT=3000 \
  ecommerce-shop:latest
```

## Executando com Docker Compose

### Iniciar os Serviços

```bash
# Iniciar em modo foreground (logs visíveis)
docker-compose up

# Iniciar em background
docker-compose up -d

# Reconstruir imagens antes de iniciar
docker-compose up --build
```

### Parar os Serviços

```bash
# Parar containers (preserva dados)
docker-compose stop

# Parar e remover containers
docker-compose down

# Remover também volumes
docker-compose down -v
```

### Visualizar Logs

```bash
# Logs de todos os serviços
docker-compose logs

# Logs em tempo real
docker-compose logs -f

# Logs de um serviço específico
docker-compose logs -f app
```

## Verificação de Saúde

### Health Check

O container inclui um health check automático:

```bash
# Verificar status do container
docker ps

# Verificar logs do health check
docker inspect --format='{{json .State.Health}}' ecommerce-app | jq
```

### Teste Manual

```bash
# Acessar a aplicação
curl http://localhost:3000

# Verificar status HTTP
curl -I http://localhost:3000
```

## Gerenciamento de Imagens

### Listar Imagens

```bash
docker images ecommerce-shop
```

### Remover Imagens

```bash
# Remover imagem específica
docker rmi ecommerce-shop:latest

# Remover imagem com força
docker rmi -f ecommerce-shop:latest

# Limpar imagens não utilizadas
docker image prune
```

## Gerenciamento de Containers

### Listar Containers

```bash
# Containers em execução
docker ps

# Todos os containers
docker ps -a
```

### Inspecionar Container

```bash
# Informações detalhadas
docker inspect ecommerce-app

# Apenas IP
docker inspect -f '{{range .NetworkSettings.Networks}}{{.IPAddress}}{{end}}' ecommerce-app
```

### Executar Comandos no Container

```bash
# Abrir shell interativo
docker exec -it ecommerce-app /bin/sh

# Executar comando
docker exec ecommerce-app node --version
```

## Otimizações e Boas Práticas

### Tamanho da Imagem

A imagem usa:
- **Base**: `node:22-alpine` (imagem leve ~150MB)
- **Build multi-stage**: Reduz tamanho final
- **`.dockerignore`**: Exclui arquivos desnecessários

Tamanho estimado: ~200-250MB

### Performance

- **Health check**: Monitora saúde do container
- **Restart policy**: Reinicia automaticamente em caso de falha
- **Resource limits**: Limita CPU e memória

### Segurança

- Executa como usuário não-root (padrão do Alpine)
- Sem volumes writable
- Sem privilégios elevados

## Troubleshooting

### Container não inicia

```bash
# Verificar logs
docker logs ecommerce-app

# Verificar status
docker inspect ecommerce-app | grep -A 5 State
```

### Porta já em uso

```bash
# Usar porta diferente
docker run -p 8000:3000 ecommerce-shop:latest

# Ou parar container anterior
docker stop $(docker ps -q)
```

### Erro de build

```bash
# Limpar cache de build
docker build --no-cache -t ecommerce-shop:latest .

# Verificar Dockerfile
docker build --progress=plain -t ecommerce-shop:latest .
```

## Deployment

### Publicar no Docker Hub

```bash
# Login
docker login

# Tag
docker tag ecommerce-shop:latest seu-usuario/ecommerce-shop:latest

# Push
docker push seu-usuario/ecommerce-shop:latest
```

### Executar em Produção

```bash
# Com restart policy
docker run -d \
  --restart always \
  -p 3000:3000 \
  --name ecommerce-prod \
  ecommerce-shop:latest

# Com logging
docker run -d \
  --restart always \
  -p 3000:3000 \
  --log-driver json-file \
  --log-opt max-size=10m \
  --log-opt max-file=3 \
  ecommerce-shop:latest
```

## Referências

- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [Node.js Docker Best Practices](https://nodejs.org/en/docs/guides/nodejs-docker-webapp/)
