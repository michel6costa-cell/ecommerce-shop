/**
 * PÁGINA: Category
 * 
 * Página de categoria com filtros de preço e ordenação.
 * Parte da camada de apresentação (Presentation Layer).
 */

import { useState, useEffect } from 'react';
import { useRoute, Link } from 'wouter';
import { Product } from '@/data/mockData';
import {
  ProductService,
  CategoryService,
  AnalyticsService,
} from '@/services/ecommerceService';
import Header from '@/components/Header';
import ProductCard from '@/components/ProductCard';
import Cart from '@/components/Cart';
import { useCart } from '@/hooks/useCart';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { ChevronLeft } from 'lucide-react';
import { toast } from 'sonner';

export default function Category() {
  const [, params] = useRoute('/category/:slug');
  const [products, setProducts] = useState<Product[]>([]);
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState<'price-asc' | 'price-desc' | 'rating' | 'newest'>('newest');

  const cart = useCart();
  const categorySlug = params?.slug || '';
  const category = CategoryService.getCategoryBySlug(categorySlug);

  // Carrega produtos da categoria
  useEffect(() => {
    if (categorySlug) {
      const categoryProducts = ProductService.getProductsByCategory(categorySlug);
      setProducts(categoryProducts);
    }
  }, [categorySlug]);

  // Aplica filtros
  useEffect(() => {
    let filtered = [...products];

    // Filtro de preço
    filtered = filtered.filter(
      (p) => p.price >= priceRange[0] && p.price <= priceRange[1]
    );

    // Filtro de rating
    filtered = filtered.filter((p) => p.rating >= minRating);

    // Ordenação
    filtered = ProductService.sortProducts(filtered, sortBy);

    setFilteredProducts(filtered);
  }, [products, priceRange, minRating, sortBy]);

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
    } else {
      const categoryProducts = ProductService.getProductsByCategory(categorySlug);
      setProducts(categoryProducts);
    }
  };

  if (!category) {
    return (
      <div className="min-h-screen bg-background">
        <Header
          cartItemCount={cart.itemCount}
          onCartClick={() => setCartOpen(true)}
          onSearch={handleSearch}
        />
        <div className="container py-20 text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">
            Categoria não encontrada
          </h1>
          <Link href="/">
            <Button>Voltar para Home</Button>
          </Link>
        </div>
      </div>
    );
  }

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

      {/* Breadcrumb */}
      <div className="border-b border-border bg-secondary/30">
        <div className="container py-4">
          <div className="flex items-center gap-2 text-sm">
            <Link href="/">
              <span className="text-muted-foreground hover:text-foreground transition-colors cursor-pointer">
                Home
              </span>
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="font-semibold text-foreground">{category.name}</span>
          </div>
        </div>
      </div>

      <div className="container py-12">
        {/* Page Header */}
        <div className="mb-12">
          <div className="flex items-center gap-4 mb-4">
            <div className="text-4xl">{category.icon}</div>
            <div>
              <h1 className="text-4xl font-bold text-foreground mb-2">
                {category.name}
              </h1>
              <p className="text-muted-foreground">
                {filteredProducts.length} produtos disponíveis
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar - Filters */}
          <aside className="lg:col-span-1">
            <div className="bg-white border border-border rounded-lg p-6 sticky top-24">
              <h3 className="font-bold text-lg mb-6">Filtros</h3>

              {/* Price Filter */}
              <div className="mb-8">
                <label className="font-semibold text-sm text-foreground mb-4 block">
                  Preço: R$ {priceRange[0]} - R$ {priceRange[1]}
                </label>
                <Slider
                  min={0}
                  max={500}
                  step={10}
                  value={priceRange}
                  onValueChange={setPriceRange}
                  className="w-full"
                />
              </div>

              {/* Rating Filter */}
              <div className="mb-8">
                <label className="font-semibold text-sm text-foreground mb-4 block">
                  Avaliação Mínima
                </label>
                <div className="space-y-2">
                  {[0, 3, 4, 4.5].map((rating) => (
                    <label
                      key={rating}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="rating"
                        value={rating}
                        checked={minRating === rating}
                        onChange={(e) => setMinRating(Number(e.target.value))}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-muted-foreground">
                        {rating === 0 ? 'Todas' : `${rating}+ ⭐`}
                      </span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Reset Filters */}
              <Button
                onClick={() => {
                  setPriceRange([0, 500]);
                  setMinRating(0);
                  setSortBy('newest');
                }}
                variant="outline"
                className="w-full"
              >
                Limpar Filtros
              </Button>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {/* Sort Controls */}
            <div className="flex justify-end mb-8">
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

            {/* Products Grid */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {filteredProducts.map((product) => (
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
                  Tente ajustar seus filtros
                </p>
                <Button
                  onClick={() => {
                    setPriceRange([0, 500]);
                    setMinRating(0);
                  }}
                  variant="outline"
                >
                  Limpar Filtros
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
