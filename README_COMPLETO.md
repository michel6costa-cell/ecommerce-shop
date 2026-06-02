# E-Commerce Shop MVP

Aplicação web de compras online desenvolvida com **React 19**, **TailwindCSS 4** e **arquitetura em 3 camadas**, containerizada com **Docker**.

## 📋 Visão Geral

Este projeto implementa um **Minimum Viable Product (MVP)** de um e-commerce profissional com todas as funcionalidades essenciais:

- **Catálogo de produtos** com 12 itens em 6 categorias
- **Sistema de busca e filtros** (preço, avaliação, categoria)
- **Carrinho de compras** com gerenciamento de itens
- **Página de checkout** com formulário de pedido
- **Interface responsiva** para desktop e mobile
- **Arquitetura em 3 camadas** (Data, Service, Presentation)
- **Containerização com Docker** para deployment fácil

## 🎯 Objetivos do Projeto

Este MVP foi desenvolvido com os seguintes objetivos:

1. Demonstrar a implementação de uma arquitetura em 3 camadas em uma aplicação React
2. Utilizar tecnologias modernas (React 19, TypeScript, TailwindCSS 4)
3. Implementar boas práticas de engenharia de software
4. Containerizar a aplicação com Docker
5. Documentar todo o processo de desenvolvimento
6. Criar uma base sólida para expansão futura

## 🏗️ Arquitetura

O projeto segue a **arquitetura em 3 camadas**, separando a lógica em três níveis distintos:

### 1. Camada de Dados (Data Layer)

Responsável por fornecer os dados da aplicação:

```
client/src/data/
└── mockData.ts          # Dados mockados em memória
    ├── mockProducts     # 12 produtos
    ├── mockCategories   # 6 categorias
    ├── mockOrders       # Pedidos
    └── mockUser         # Usuário simulado
```

### 2. Camada de Serviços (Service Layer)

Contém a lógica de negócio e operações sobre os dados:

```
client/src/services/
└── ecommerceService.ts  # Serviços da aplicação
    ├── ProductService   # Busca, filtro, ordenação
    ├── CartService      # Gerenciamento do carrinho
    ├── UserService      # Autenticação simulada
    ├── OrderService     # Criação de pedidos
    └── AnalyticsService # Rastreamento de eventos
```

### 3. Camada de Apresentação (Presentation Layer)

Componentes React que renderizam a interface:

```
client/src/
├── pages/               # Páginas da aplicação
│   ├── Home.tsx         # Página inicial
│   ├── Category.tsx     # Página de categoria
│   ├── Checkout.tsx     # Página de checkout
│   └── NotFound.tsx     # Página 404
├── components/          # Componentes reutilizáveis
│   ├── Header.tsx       # Cabeçalho com navegação
│   ├── ProductCard.tsx  # Card de produto
│   ├── Cart.tsx         # Painel do carrinho
│   └── ui/              # Componentes shadcn/ui
└── hooks/               # Custom hooks
    └── useCart.ts       # Hook para gerenciar carrinho
```

## 🚀 Tecnologias

| Categoria | Tecnologia | Versão | Descrição |
|-----------|-----------|--------|-----------|
| **Frontend** | React | 19.2.1 | Biblioteca para UI |
| | TypeScript | 5.6.3 | Tipagem estática |
| | TailwindCSS | 4.1.14 | Framework CSS utilitário |
| | Vite | 7.1.7 | Build tool e dev server |
| | Wouter | 3.3.5 | Roteador leve |
| | shadcn/ui | - | Componentes UI |
| **Backend** | Node.js | 22.13.0 | Runtime JavaScript |
| | Express | 4.21.2 | Framework web |
| **DevOps** | Docker | 20.10+ | Containerização |
| | Docker Compose | 2.0+ | Orquestração |

## 📦 Instalação

### Pré-requisitos

- **Node.js** 22.13.0+
- **pnpm** 10.15.1+
- **Docker** 20.10+ (opcional, para containerização)
- **Docker Compose** 2.0+ (opcional)

### Setup Local

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/ecommerce-shop.git
cd ecommerce-shop

# Instalar dependências
pnpm install

# Iniciar servidor de desenvolvimento
pnpm dev

# Acessar em http://localhost:3000
```

### Build para Produção

```bash
# Compilar para produção
pnpm build

# Verificar build localmente
pnpm preview

# Iniciar servidor de produção
pnpm start
```

## 🐳 Docker

### Build da Imagem

```bash
# Construir imagem
docker build -t ecommerce-shop:latest .

# Verificar imagem
docker images | grep ecommerce-shop
```

### Executar com Docker

```bash
# Modo standalone
docker run -p 3000:3000 ecommerce-shop:latest

# Modo background
docker run -d -p 3000:3000 --name ecommerce-app ecommerce-shop:latest
```

### Usar Docker Compose

```bash
# Iniciar serviços
docker-compose up -d

# Ver logs
docker-compose logs -f app

# Parar serviços
docker-compose down
```

Para mais detalhes, consulte [DOCKER.md](DOCKER.md).

## 📚 Funcionalidades

### Home (Página Inicial)

- Hero section com chamada à ação
- Listagem de todos os produtos
- Ordenação (preço, avaliação, mais recentes)
- Busca de produtos em tempo real
- Footer com informações

### Categorias

- Filtro de preço (slider)
- Filtro de avaliação mínima
- Ordenação de produtos
- Breadcrumb de navegação
- Grid responsivo

### Carrinho

- Painel lateral com itens
- Controle de quantidade
- Cálculo automático do total
- Botão para remover itens
- Link para checkout

### Checkout

- Formulário de informações pessoais
- Campos de endereço de entrega
- Informações de pagamento
- Resumo do pedido
- Confirmação com número de referência

## 📋 Estrutura de Arquivos

```
ecommerce-shop/
├── client/                          # Código frontend
│   ├── src/
│   │   ├── components/              # Componentes React
│   │   ├── pages/                   # Páginas da aplicação
│   │   ├── data/                    # Camada de dados
│   │   ├── services/                # Camada de serviços
│   │   ├── hooks/                   # Custom hooks
│   │   ├── contexts/                # Contextos React
│   │   ├── lib/                     # Utilitários
│   │   ├── App.tsx                  # Componente raiz
│   │   ├── main.tsx                 # Ponto de entrada
│   │   └── index.css                # Estilos globais
│   ├── public/                      # Arquivos estáticos
│   └── index.html                   # HTML principal
├── server/                          # Código backend
├── Dockerfile                       # Configuração Docker
├── docker-compose.yml               # Orquestração Docker
├── .dockerignore                    # Arquivos ignorados
├── package.json                     # Dependências
├── pnpm-lock.yaml                   # Lock file
├── tsconfig.json                    # Configuração TypeScript
├── vite.config.ts                   # Configuração Vite
├── DOCKER.md                        # Documentação Docker
├── RELATORIO_TECNICO.tex            # Relatório técnico (LaTeX)
└── README.md                        # Este arquivo
```

## 🔧 Scripts Disponíveis

```bash
# Desenvolvimento
pnpm dev              # Inicia servidor de desenvolvimento

# Build
pnpm build            # Compila para produção
pnpm preview          # Visualiza build localmente

# Produção
pnpm start            # Inicia servidor de produção

# Qualidade de código
pnpm check            # Verifica tipos TypeScript
pnpm format           # Formata código com Prettier

# Docker
docker build -t ecommerce-shop:latest .
docker-compose up -d
```

## 📝 Padrões de Commit

O projeto segue a convenção **Conventional Commits**:

```
<tipo>(<escopo>): <assunto>

<corpo>

<rodapé>
```

### Tipos de Commit

| Tipo | Descrição |
|------|-----------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Documentação |
| `style` | Formatação (sem lógica) |
| `refactor` | Refatoração |
| `perf` | Performance |
| `test` | Testes |
| `chore` | Build, deps, etc |

### Exemplos

```bash
git commit -m "feat(cart): adicionar funcionalidade de remover item"
git commit -m "fix(header): corrigir menu mobile"
git commit -m "docs(readme): adicionar instruções de setup"
git commit -m "refactor(services): simplificar ProductService"
```

## 🎨 Design e Estilo

O projeto utiliza **TailwindCSS 4** com:

- Sistema de cores customizado (primário, secundário, etc.)
- Componentes shadcn/ui pré-estilizados
- Responsividade mobile-first
- Animações e transições suaves
- Tema claro por padrão (tema escuro pode ser adicionado)

### Paleta de Cores

- **Primário**: Azul (#3B82F6)
- **Secundário**: Cinza (#F3F4F6)
- **Acentos**: Laranja (#FF6B35), Verde-esmeralda (#2ECC71)
- **Fundo**: Branco (#FFFFFF)
- **Texto**: Preto profundo (#1A1A1A)

## 🧪 Testes

Atualmente, o projeto não inclui testes automatizados. Para adicionar testes, considere:

- **Testes Unitários**: Vitest
- **Testes de Integração**: React Testing Library
- **Testes E2E**: Playwright ou Cypress

## 🚀 Deployment

### Opção 1: Docker

```bash
# Build e push para Docker Hub
docker build -t seu-usuario/ecommerce-shop:latest .
docker push seu-usuario/ecommerce-shop:latest

# Executar em produção
docker run -d \
  --restart always \
  -p 3000:3000 \
  seu-usuario/ecommerce-shop:latest
```

### Opção 2: Vercel, Netlify, etc

```bash
# Vercel
vercel deploy

# Netlify
netlify deploy
```

### Opção 3: VPS/Servidor

```bash
# SSH no servidor
ssh usuario@seu-servidor.com

# Clonar repositório
git clone https://github.com/seu-usuario/ecommerce-shop.git
cd ecommerce-shop

# Instalar dependências
pnpm install

# Build
pnpm build

# Iniciar com PM2
pm2 start "pnpm start" --name ecommerce
```

## 📖 Documentação

- **[DOCKER.md](DOCKER.md)** - Guia completo de Docker
- **[RELATORIO_TECNICO.tex](RELATORIO_TECNICO.tex)** - Relatório técnico em LaTeX
- **[package.json](package.json)** - Dependências e scripts

## 🔐 Segurança

O projeto implementa boas práticas de segurança:

- Tipagem forte com TypeScript
- Validação de entrada com Zod
- Sem dados sensíveis no código
- Variáveis de ambiente para configuração
- Imagem Docker leve e segura

## 📈 Performance

Otimizações implementadas:

- Build otimizado com Vite
- Tree-shaking de dependências
- Imagens comprimidas
- CSS minificado
- JavaScript minificado
- Tamanho da imagem Docker: ~200-250MB

## 🐛 Troubleshooting

### Erro: "Port 3000 already in use"

```bash
# Usar porta diferente
pnpm dev -- --port 3001

# Ou parar processo anterior
lsof -i :3000
kill -9 <PID>
```

### Erro: "Module not found"

```bash
# Limpar cache e reinstalar
rm -rf node_modules pnpm-lock.yaml
pnpm install
```

### Erro: "Docker build fails"

```bash
# Limpar cache de build
docker build --no-cache -t ecommerce-shop:latest .
```

## 🤝 Contribuindo

Para contribuir com o projeto:

1. Fork o repositório
2. Crie uma branch para sua feature (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'feat: adicionar nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 📞 Contato

Para dúvidas ou sugestões, abra uma issue no repositório.

## 🎓 Extensões Futuras

O MVP pode ser expandido com:

- **Backend**: API REST com Express, banco de dados (PostgreSQL)
- **Autenticação**: Sistema de login com JWT
- **Pagamento**: Integração com Stripe ou PayPal
- **Admin**: Painel de administração para gerenciar produtos
- **Avaliações**: Sistema de comentários e avaliações
- **CI/CD**: GitHub Actions para testes e deployment automático
- **Testes**: Testes unitários, integração e E2E
- **Monitoramento**: Logging e analytics

## 🙏 Agradecimentos

Desenvolvido com ❤️ usando:

- React
- TypeScript
- TailwindCSS
- Docker
- E muitas outras ferramentas incríveis

---

**Última atualização**: Junho 2024
