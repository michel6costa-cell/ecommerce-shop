# Guia de Contribuição

Obrigado por considerar contribuir com o E-Commerce Shop MVP! Este documento fornece diretrizes e instruções para contribuir com o projeto.

## 📋 Índice

1. [Código de Conduta](#código-de-conduta)
2. [Como Contribuir](#como-contribuir)
3. [Padrões de Código](#padrões-de-código)
4. [Processo de Pull Request](#processo-de-pull-request)
5. [Padrões de Commit](#padrões-de-commit)
6. [Reportar Bugs](#reportar-bugs)
7. [Sugerir Melhorias](#sugerir-melhorias)

## 🤝 Código de Conduta

Este projeto adota um Código de Conduta para garantir um ambiente respeitoso e inclusivo. Esperamos que todos os contribuidores:

- Sejam respeitosos com outros contribuidores
- Aceitem críticas construtivas
- Mantenham a discussão focada no projeto
- Respeitem a diversidade de opiniões

## 💡 Como Contribuir

Existem várias formas de contribuir com o projeto:

### 1. Reportar Bugs

Se encontrar um bug, abra uma issue com:

- Descrição clara do problema
- Passos para reproduzir
- Comportamento esperado vs. observado
- Ambiente (SO, navegador, versão do Node.js)

### 2. Sugerir Melhorias

Sugestões são bem-vindas! Abra uma issue descrevendo:

- A melhoria proposta
- Justificativa e casos de uso
- Possível implementação

### 3. Submeter Código

Para submeter código:

1. Fork o repositório
2. Crie uma branch para sua feature
3. Faça commits seguindo os padrões
4. Abra um Pull Request

## 🎨 Padrões de Código

### TypeScript

- Use tipos explícitos sempre que possível
- Evite usar `any`
- Prefira interfaces a tipos quando apropriado
- Documente tipos complexos

```typescript
// ✅ Bom
interface Product {
  id: string;
  name: string;
  price: number;
}

function getProduct(id: string): Product | undefined {
  // ...
}

// ❌ Evitar
function getProduct(id: any): any {
  // ...
}
```

### React

- Use componentes funcionais com Hooks
- Props bem tipadas
- Componentes pequenos e reutilizáveis
- Evite re-renders desnecessários

```typescript
// ✅ Bom
interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div onClick={() => onAddToCart(product)}>
      {product.name}
    </div>
  );
}

// ❌ Evitar
export default function ProductCard(props: any) {
  return <div onClick={() => props.onAddToCart(props.product)}>
    {props.product.name}
  </div>;
}
```

### Nomes e Convenções

- Variáveis e funções: `camelCase`
- Componentes e classes: `PascalCase`
- Constantes: `UPPER_SNAKE_CASE`
- Nomes descritivos e significativos

```typescript
// ✅ Bom
const maxProductsPerPage = 12;
const handleAddToCart = () => {};
const ProductCard = () => {};

// ❌ Evitar
const max = 12;
const handle = () => {};
const pc = () => {};
```

### Comentários

- Comente apenas lógica complexa
- Mantenha comentários atualizados
- Use comentários para explicar o "por quê", não o "o quê"

```typescript
// ✅ Bom
// Calcula desconto progressivo baseado em quantidade
const discount = Math.min(quantity * 0.05, 0.25);

// ❌ Evitar
// Multiplica quantidade por 0.05
const discount = quantity * 0.05;
```

## 🔄 Processo de Pull Request

### Antes de Submeter

1. **Atualize sua branch**

```bash
git fetch origin
git rebase origin/main
```

2. **Teste suas mudanças**

```bash
pnpm check      # Verifica tipos
pnpm format     # Formata código
pnpm build      # Build de produção
```

3. **Escreva mensagens de commit claras**

Siga a convenção Conventional Commits (veja abaixo).

### Submeter o PR

1. Faça push da sua branch
2. Abra um Pull Request no GitHub
3. Preencha o template do PR com:
   - Descrição das mudanças
   - Tipo de mudança (feat, fix, refactor, etc.)
   - Testes realizados
   - Screenshots (se aplicável)
   - Checklist de verificação

### Template de PR

```markdown
## Descrição
Breve descrição das mudanças.

## Tipo de Mudança
- [ ] Nova funcionalidade
- [ ] Correção de bug
- [ ] Refatoração
- [ ] Documentação

## Como Testar
Passos para testar as mudanças.

## Checklist
- [ ] Código segue os padrões do projeto
- [ ] Testes passam (se aplicável)
- [ ] Documentação atualizada
- [ ] Sem erros TypeScript
- [ ] Commits seguem Conventional Commits
```

## 📝 Padrões de Commit

O projeto segue **Conventional Commits**:

```
<tipo>(<escopo>): <assunto>

<corpo>

<rodapé>
```

### Tipos

| Tipo | Descrição |
|------|-----------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Documentação |
| `style` | Formatação (sem lógica) |
| `refactor` | Refatoração de código |
| `perf` | Melhorias de performance |
| `test` | Adição/alteração de testes |
| `chore` | Build, deps, etc |

### Escopos

Escopos comuns:

- `cart` - Carrinho de compras
- `product` - Produtos e catálogo
- `checkout` - Página de checkout
- `header` - Cabeçalho e navegação
- `api` - Serviços e API
- `types` - Tipos TypeScript
- `docker` - Configuração Docker
- `docs` - Documentação

### Exemplos

```bash
git commit -m "feat(cart): adicionar funcionalidade de remover item"

git commit -m "fix(header): corrigir menu mobile em resolução pequena
- Ajusta breakpoint do menu
- Melhora acessibilidade do menu"

git commit -m "refactor(services): simplificar ProductService
Removes duplicate code and improves performance"

git commit -m "docs(readme): adicionar instruções de Docker"

git commit -m "perf(images): otimizar tamanho de imagens
Reduz tamanho total em 15%"
```

## 🐛 Reportar Bugs

Ao reportar um bug, inclua:

### Informações Obrigatórias

- Descrição clara do bug
- Passos para reproduzir
- Comportamento esperado
- Comportamento observado

### Informações Úteis

- Versão do Node.js
- Sistema operacional
- Navegador (se aplicável)
- Stack trace (se disponível)

### Template de Bug Report

```markdown
## Descrição
Descrição clara do bug.

## Passos para Reproduzir
1. Passo 1
2. Passo 2
3. Passo 3

## Comportamento Esperado
O que deveria acontecer.

## Comportamento Observado
O que realmente aconteceu.

## Informações do Ambiente
- Node.js: 22.13.0
- OS: Ubuntu 22.04
- Navegador: Chrome 120

## Stack Trace (se aplicável)
```
Error: ...
  at ...
```
```

## 💡 Sugerir Melhorias

Sugestões de melhorias são bem-vindas!

### Template de Sugestão

```markdown
## Descrição
Descrição clara da melhoria sugerida.

## Justificativa
Por que essa melhoria seria útil?

## Possível Implementação
Como você imagina que seria implementada?

## Exemplos
Exemplos de uso ou casos de uso.
```

## 🔍 Revisão de Código

Ao revisar código:

- Seja respeitoso e construtivo
- Foque no código, não na pessoa
- Sugira melhorias, não ordene
- Reconheça bom código

## 📚 Recursos Úteis

- [Conventional Commits](https://www.conventionalcommits.org)
- [React Best Practices](https://react.dev/learn)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

## ❓ Dúvidas?

Se tiver dúvidas:

1. Verifique a documentação existente
2. Procure issues relacionadas
3. Abra uma discussão no GitHub
4. Pergunte em um Pull Request

---

Obrigado por contribuir! 🎉
