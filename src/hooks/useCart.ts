'use client';

import { useCartContext } from '@/contexts/CartContext';
import { Product } from '@/types/product';
import { CartItem } from '@/types/common';

export function useCart() {
  const cart = useCartContext();

  const addToCart = (product: Product, quantity: number = 1) => {
    const item: CartItem = {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      image: product.images[0]?.url || '',
      slug: product.slug,
    };
    cart.addItem(item);
  };

  const isInCart = (productId: string) => {
    return cart.items.some((item) => item.productId === productId);
  };

  const getItemQuantity = (productId: string) => {
    const item = cart.items.find((item) => item.productId === productId);
    return item?.quantity || 0;
  };

  return {
    ...cart,
    addToCart,
    isInCart,
    getItemQuantity,
  };
}
