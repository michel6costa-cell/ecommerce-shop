/**
 * COMPONENTE: ProductCard
 * 
 * Card individual de produto com imagem, preço, rating e botão de compra.
 * Parte da camada de apresentação (Presentation Layer).
 */

import { Product } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Star, ShoppingCart } from 'lucide-react';
import { Link } from 'wouter';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  const discountPercentage = product.originalPrice
    ? Math.round(
        ((product.originalPrice - product.price) / product.originalPrice) *
          100
      )
    : 0;

  return (
    <div className="group flex flex-col h-full">
      <Link href={`/product/${product.id}`}>
        <a className="block flex-1">
          <div className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-200 h-full flex flex-col">
            {/* Image Container */}
            <div className="relative overflow-hidden bg-secondary/50 aspect-square">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />

              {/* Stock Badge */}
              {!product.inStock && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white font-semibold">Fora de Estoque</span>
                </div>
              )}

              {/* Discount Badge */}
              {discountPercentage > 0 && (
                <Badge
                  variant="default"
                  className="absolute top-3 right-3 bg-orange-600 hover:bg-orange-700"
                >
                  -{discountPercentage}%
                </Badge>
              )}
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1">
              {/* Category */}
              <span className="text-xs font-medium text-muted-foreground mb-2 uppercase tracking-wide">
                {product.category}
              </span>

              {/* Title */}
              <h3 className="font-semibold text-foreground line-clamp-2 mb-2 group-hover:text-primary transition-colors">
                {product.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground line-clamp-2 mb-3 flex-1">
                {product.description}
              </p>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-3">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={
                        i < Math.floor(product.rating)
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-muted-foreground'
                      }
                    />
                  ))}
                </div>
                <span className="text-xs text-muted-foreground">
                  ({product.reviews})
                </span>
              </div>

              {/* Price */}
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-lg font-bold text-foreground">
                  R$ {product.price.toFixed(2)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-muted-foreground line-through">
                    R$ {product.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </a>
      </Link>

      {/* Add to Cart Button - Outside Link to avoid nested <a> */}
      <Button
        onClick={() => {
          onAddToCart(product);
        }}
        disabled={!product.inStock}
        className="w-full bg-primary hover:bg-primary/90 text-primary-foreground mt-3"
        size="sm"
      >
        <ShoppingCart size={16} className="mr-2" />
        {product.inStock ? 'Adicionar' : 'Indisponível'}
      </Button>
    </div>
  );
}
