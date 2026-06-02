# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
e este projeto segue [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-06-01

### Adicionado

- Inicialização do projeto com React 19 e TailwindCSS 4
- Arquitetura em 3 camadas (Data, Service, Presentation)
- Camada de dados com 12 produtos mockados em 6 categorias
- Camada de serviços com ProductService, CartService, OrderService
- Página inicial (Home) com listagem de produtos
- Página de categoria com filtros de preço e avaliação
- Página de checkout com formulário de pedido
- Componente Header com navegação e busca
- Componente ProductCard com informações do produto
- Componente Cart com painel lateral do carrinho
- Custom hook useCart para gerenciar estado do carrinho
- Sistema de roteamento com Wouter
- Componentes shadcn/ui para interface
- Notificações com Sonner
- Configuração Docker com build multi-stage
- Docker Compose para orquestração
- Documentação completa (README, DOCKER.md, CONTRIBUTING.md)
- Relatório técnico em LaTeX no estilo TCC
- Padrão de commits Conventional Commits
- TypeScript com tipagem forte em toda a aplicação

### Funcionalidades

- ✅ Catálogo de produtos com 12 itens
- ✅ Busca de produtos em tempo real
- ✅ Filtros por preço e avaliação
- ✅ Ordenação (preço, avaliação, mais recentes)
- ✅ Carrinho de compras funcional
- ✅ Página de checkout com formulário
- ✅ Confirmação de pedido
- ✅ Interface responsiva (desktop e mobile)
- ✅ Tema claro
- ✅ Navegação entre páginas

### Tecnologias

- React 19.2.1
- TypeScript 5.6.3
- TailwindCSS 4.1.14
- Vite 7.1.7
- Wouter 3.3.5
- shadcn/ui
- Lucide React 0.453.0
- Sonner 2.0.7
- Docker 20.10+
- Node.js 22.13.0

### Documentação

- README.md com guia completo
- DOCKER.md com instruções de containerização
- CONTRIBUTING.md com guia de contribuição
- CHANGELOG.md (este arquivo)
- RELATORIO_TECNICO.tex com documentação técnica
- Comentários de código explicando arquitetura

### Estrutura do Projeto

```
ecommerce-shop/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── data/
│   │   ├── services/
│   │   ├── hooks/
│   │   └── contexts/
│   └── public/
├── server/
├── Dockerfile
├── docker-compose.yml
└── documentação
```

### Padrões Implementados

- Arquitetura em 3 camadas
- Separation of Concerns
- Custom React Hooks
- TypeScript strict mode
- Conventional Commits
- Semantic Versioning

### Próximas Versões Planejadas

- [ ] 1.1.0 - Integração com banco de dados
- [ ] 1.2.0 - Sistema de autenticação
- [ ] 1.3.0 - Integração com Stripe
- [ ] 2.0.0 - Painel de administração

---

## Notas

Este é o MVP inicial do projeto E-Commerce Shop. Todas as funcionalidades essenciais foram implementadas e documentadas.

Para mais informações, consulte:
- [README.md](README.md)
- [DOCKER.md](DOCKER.md)
- [CONTRIBUTING.md](CONTRIBUTING.md)
- [RELATORIO_TECNICO.tex](RELATORIO_TECNICO.tex)
