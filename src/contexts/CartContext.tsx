import React, { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from '@/hooks/use-toast';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image?: string;
  features: string[];

  // ADIÇÃO PARA PLANO DE DIAS
  durationLabel?: string; 
  durationValue?: number;
}

interface CartItem extends Product {
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string, durationValue?: number) => void;
  updateQuantity: (productId: string, quantity: number, durationValue?: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getTotalItems: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existingItem = prev.find(
        (item) =>
          item.id === product.id &&
          item.durationValue === product.durationValue // <= diferencia durações
      );

      if (existingItem) {
        toast({
          title: "Quantidade atualizada!",
          description: `${product.name} (${product.durationLabel}) agora possui mais 1 unidade.`,
        });

        return prev.map((item) =>
          item.id === product.id && item.durationValue === product.durationValue
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      toast({
        title: "Adicionado ao carrinho!",
        description: `${product.name} (${product.durationLabel || "1 Mês"}) foi adicionado.`,
      });

      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string, durationValue?: number) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.id === productId && item.durationValue === durationValue)
      )
    );

    toast({
      title: "Removido do carrinho",
      description: "O item foi removido com sucesso.",
    });
  };

  const updateQuantity = (
    productId: string,
    quantity: number,
    durationValue?: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, durationValue);
      return;
    }

    setCart((prev) =>
      prev.map((item) =>
        item.id === productId && item.durationValue === durationValue
          ? { ...item, quantity }
          : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const getTotalPrice = () =>
    cart.reduce((total, item) => total + item.price * item.quantity, 0);

  const getTotalItems = () =>
    cart.reduce((total, item) => total + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        getTotalPrice,
        getTotalItems,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de um CartProvider");
  return ctx;
};
