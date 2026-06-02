/**
 * COMPONENTE: Header
 * 
 * Cabeçalho da aplicação com navegação, busca e carrinho.
 * Parte da camada de apresentação (Presentation Layer).
 */

import { useState } from 'react';
import { Link } from 'wouter';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface HeaderProps {
  cartItemCount: number;
  onCartClick: () => void;
  onSearch: (query: string) => void;
}

export default function Header({
  cartItemCount,
  onCartClick,
  onSearch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(searchQuery);
  };

  const categories = [
    { name: 'Eletrônicos', slug: 'eletronicos' },
    { name: 'Roupas', slug: 'roupas' },
    { name: 'Livros', slug: 'livros' },
    { name: 'Casa & Jardim', slug: 'casa-jardim' },
    { name: 'Esportes', slug: 'esportes' },
    { name: 'Beleza', slug: 'beleza' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm">
      <div className="container">
        {/* Desktop Header */}
        <div className="hidden md:flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-2xl text-primary hover:opacity-80 transition-opacity no-underline">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-orange-600 rounded-lg flex items-center justify-center text-white">
                🛍️
              </div>
              <span>ShopHub</span>
            </a>
          </Link>

          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex-1 max-w-md mx-8"
          >
            <div className="relative">
              <Input
                type="text"
                placeholder="Buscar produtos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-10"
              />
              <button
                type="submit"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <Search size={18} />
              </button>
            </div>
          </form>

          {/* Cart Button */}
          <button
            onClick={onCartClick}
            className="relative p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <ShoppingCart size={24} className="text-foreground" />
            {cartItemCount > 0 && (
              <Badge
                variant="default"
                className="absolute -top-2 -right-2 w-6 h-6 flex items-center justify-center p-0 bg-orange-600"
              >
                {cartItemCount}
              </Badge>
            )}
          </button>
        </div>

        {/* Mobile Header */}
        <div className="md:hidden flex items-center justify-between h-16">
          <Link href="/">
            <a className="flex items-center gap-2 font-bold text-lg text-primary no-underline">
              <div className="w-7 h-7 bg-gradient-to-br from-primary to-orange-600 rounded-lg flex items-center justify-center text-white text-sm">
                🛍️
              </div>
              <span>ShopHub</span>
            </a>
          </Link>

          <div className="flex items-center gap-2">
            <button
              onClick={onCartClick}
              className="relative p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              <ShoppingCart size={20} className="text-foreground" />
              {cartItemCount > 0 && (
                <Badge
                  variant="default"
                  className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 bg-orange-600 text-xs"
                >
                  {cartItemCount}
                </Badge>
              )}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 hover:bg-secondary rounded-lg transition-colors"
            >
              {mobileMenuOpen ? (
                <X size={20} />
              ) : (
                <Menu size={20} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-border">
            <form
              onSubmit={handleSearch}
              className="mb-4 mt-4"
            >
              <div className="relative">
                <Input
                  type="text"
                  placeholder="Buscar produtos..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pr-10"
                />
                <button
                  type="submit"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  <Search size={16} />
                </button>
              </div>
            </form>

            <nav className="flex flex-col gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                >
                  <a
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2 hover:bg-secondary rounded-lg transition-colors text-sm block"
                  >
                    {cat.name}
                  </a>
                </Link>
              ))}
            </nav>
          </div>
        )}
      </div>

      {/* Desktop Navigation Bar */}
      <nav className="hidden md:block border-t border-border bg-secondary/30">
        <div className="container flex gap-6 h-12 items-center">
          {categories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
            >
              <a className="text-sm font-medium text-foreground hover:text-primary transition-colors whitespace-nowrap no-underline">
                {cat.name}
              </a>
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
