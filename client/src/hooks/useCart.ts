/**
 * Hook customizado para gerenciar o carrinho de compras
 * Utiliza a camada de serviços (CartService) para operações
 */

import { useEffect, useState } from 'react';
import { CartItem, Product } from '@/data/mockData';
import { CartService } from '@/services/ecommerceService';

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  // Atualiza o estado do carrinho
  const updateCart = () => {
    setItems(CartService.getCart());
    setTotal(CartService.getCartTotal());
    setItemCount(CartService.getCartItemCount());
  };

  // Inicializa o carrinho
  useEffect(() => {
    updateCart();
  }, []);

  const addToCart = (product: Product, quantity: number = 1) => {
    CartService.addToCart(product, quantity);
    updateCart();
  };

  const removeFromCart = (productId: string) => {
    CartService.removeFromCart(productId);
    updateCart();
  };

  const updateQuantity = (productId: string, quantity: number) => {
    CartService.updateCartItemQuantity(productId, quantity);
    updateCart();
  };

  const clearCart = () => {
    CartService.clearCart();
    updateCart();
  };

  const isEmpty = CartService.isCartEmpty();

  return {
    items,
    total,
    itemCount,
    isEmpty,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
  };
}
