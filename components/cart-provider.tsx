"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import type { CartItem, Product } from "@/lib/types";

type CartContextValue = {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, size: string, quantity?: number) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  total: number;
  itemCount: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const cartKey = "vanta-cart";

const getKey = (item: Pick<CartItem, "productId" | "size">) => `${item.productId}:${item.size}`;

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem(cartKey);
    if (stored) {
      try {
        setItems(JSON.parse(stored) as CartItem[]);
      } catch {
        setItems([]);
      }
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem(cartKey, JSON.stringify(items));
  }, [items]);

  const addItem = useCallback((product: Product, size: string, quantity = 1) => {
    setItems((current) => {
      const nextItem: CartItem = {
        productId: product.id,
        name: product.name,
        brand: product.brand,
        size,
        quantity,
        price: product.price,
        image: product.images[0]
      };
      const nextKey = getKey(nextItem);
      const found = current.find((item) => getKey(item) === nextKey);

      if (!found) {
        return [...current, nextItem];
      }

      return current.map((item) =>
        getKey(item) === nextKey
          ? { ...item, quantity: Math.min(item.quantity + quantity, 99) }
          : item
      );
    });
    setIsOpen(true);
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems((current) => current.filter((item) => getKey(item) !== key));
  }, []);

  const updateQuantity = useCallback((key: string, quantity: number) => {
    setItems((current) =>
      current.map((item) =>
        getKey(item) === key ? { ...item, quantity: Math.max(1, Math.min(quantity, 99)) } : item
      )
    );
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);

    return {
      items,
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addItem,
      removeItem,
      updateQuantity,
      clearCart: () => setItems([]),
      total,
      itemCount
    };
  }, [addItem, isOpen, items, removeItem, updateQuantity]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used inside CartProvider");
  }
  return context;
}
