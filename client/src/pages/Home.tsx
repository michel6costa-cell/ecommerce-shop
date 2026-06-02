/**
 * PÁGINA: Home
 * 
 * Página inicial do e-commerce com listagem de produtos em destaque.
 * Parte da camada de apresentação (Presentation Layer).
 */

import { useState, useEffect } from 'react';
import { Product } from '@/data/mockData';
import { ProductService, AnalyticsService } from '@/services/ecommerceService';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import Cart from '@/components/Cart';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Zap } from 'lucide-react';
import { toast } from 'sonner';

export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating' | 'newest'>('newest');
  
  const cart = useCart();

  // Carrega produtos ao montar o componente
  useEffect(() => {
    const allProducts = ProductService.getAllProducts();
    const sorted = ProductService.sortProducts(allProducts, sortBy);
    setProducts(sorted);
  }, [sortBy]);

  const handleAddToCart = (product: Product) => {
    if (!product.inStock) {
      toast.error('Produto fora de estoque');
      return;
    }
    
    cart.addToCart(product);
    AnalyticsService.trackAddToCart(product.id, 1);
    toast.success(`${product.name} adicionado ao carrinho!`);
  };

  const handleSearch = (query: string) => {
    if (query.trim()) {
      const results = ProductService.searchProducts(query);
      setProducts(results);
      toast.info(`${results.length} produtos encontrados`);
    } else {
      const allProducts = ProductService.getAllProducts();
      setProducts(ProductService.sortProducts(allProducts, sortBy));
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
        cartItemCount={cart.itemCount}
        onCartClick={() => setCartOpen(true)}
        onSearch={handleSearch}
      />

      <Cart
        items={cart.items}
        total={cart.total}
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={cart.updateQuantity}
        onRemoveItem={cart.removeFromCart}
      />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-primary/10 to-orange-600/10 py-12 md:py-20">
        <div className="container">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="text-orange-600" size={24} />
              <span className="text-sm font-semibold text-orange-600 uppercase tracking-wide">
                Ofertas Especiais
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
              Bem-vindo à ShopHub
            </h1>
            <p className="text-lg text-muted-foreground mb-8">
              Descubra uma seleção curada de produtos de qualidade com os melhores preços do mercado.
            </p>
            <Button
              onClick={() => {
                const element = document.getElementById('products');
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 py-6"
            >
              Explorar Produtos
            </Button>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 md:py-24">
        <div className="container">
          {/* Section Header */}
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Produtos em Destaque
              </h2>
              <p className="text-muted-foreground">
                {products.length} produtos disponíveis
              </p>
            </div>

            {/* Sort Controls */}
            <div className="flex gap-2 flex-wrap justify-end">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-4 py-2 border border-border rounded-lg bg-background text-foreground text-sm font-medium hover:border-primary transition-colors cursor-pointer"
              >
                <option value="newest">Mais Recentes</option>
                <option value="price-asc">Menor Preço</option>
                <option value="price-desc">Maior Preço</option>
                <option value="rating">Melhor Avaliação</option>
              </select>
            </div>
          </div>

          {/* Products Grid */}
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onAddToCart={handleAddToCart}
                />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Nenhum produto encontrado
              </h3>
              <p className="text-muted-foreground mb-8">
                Tente ajustar seus filtros ou termos de busca
              </p>
              <Button
                onClick={() => {
                  setSortBy('newest');
                  const allProducts = ProductService.getAllProducts();
                  setProducts(allProducts);
                }}
                variant="outline"
              >
                Limpar Filtros
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-12 mt-20">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="font-bold text-lg mb-4">ShopHub</h3>
              <p className="text-sm opacity-80">
                Sua loja online de confiança com os melhores produtos.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Categorias</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Eletrônicos</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Roupas</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Livros</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Contato</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">FAQ</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Devoluções</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm opacity-80">
                <li><a href="#" className="hover:opacity-100 transition-opacity">Privacidade</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Termos</a></li>
                <li><a href="#" className="hover:opacity-100 transition-opacity">Cookies</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-sm opacity-80">
            <p>&copy; 2024 ShopHub. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
