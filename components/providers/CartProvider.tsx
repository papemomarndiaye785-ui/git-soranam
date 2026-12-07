"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import { products } from "@/data/products";
import type { CartItem, Product } from "@/lib/types";

const CART_STORAGE_KEY = "soranam-prestige-cart";
const EMPTY_CART: CartItem[] = [];

let cartItems: CartItem[] = [];
const cartListeners = new Set<() => void>();

function emitCartChange() {
  cartListeners.forEach((listener) => listener());
}

function subscribeToCart(listener: () => void) {
  cartListeners.add(listener);

  return () => {
    cartListeners.delete(listener);
  };
}

function getCartSnapshot(): CartItem[] {
  return cartItems;
}

function getCartServerSnapshot(): CartItem[] {
  return EMPTY_CART;
}

function isValidQuantity(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= 1;
}

function readStoredItems(): CartItem[] {
  if (typeof window === "undefined") {
    return EMPTY_CART;
  }

  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) {
      return EMPTY_CART;
    }

    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return EMPTY_CART;
    }

    const items: CartItem[] = [];

    for (const entry of parsed) {
      if (typeof entry !== "object" || entry === null) {
        continue;
      }

      const record = entry as Record<string, unknown>;
      const productRecord = record.product;
      if (typeof productRecord !== "object" || productRecord === null) {
        continue;
      }

      const productSlug = (productRecord as { slug?: unknown }).slug;
      if (typeof productSlug !== "string") {
        continue;
      }

      const quantity = record.quantity;
      if (!isValidQuantity(quantity)) {
        continue;
      }

      const product = products.find(
        (candidate) => candidate.slug === productSlug,
      );

      if (!product) {
        continue;
      }

      items.push({ product, quantity });
    }

    return items;
  } catch {
    // Un localStorage corrompu doit renvoyer un panier vide, sans crash.
    return EMPTY_CART;
  }
}

function persistCart(itemsToStore: CartItem[]) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(itemsToStore));
  } catch {
    // La persistance locale est optionnelle : on ignore les erreurs possibles.
  }
}

interface CartContextValue {
  items: CartItem[];
  addItem: (product: Product, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  total: number;
  /** Vrai si au moins un article du panier n'a pas de prix renseigné. */
  hasUnpriced: boolean;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const items = useSyncExternalStore(
    subscribeToCart,
    getCartSnapshot,
    getCartServerSnapshot,
  );

  useEffect(() => {
    cartItems = readStoredItems();
    emitCartChange();

    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // La persistance locale est optionnelle : on ignore les erreurs possibles.
    }
  }, []);

  const addItem = (product: Product, quantity?: number) => {
    const catalogProduct = products.find(
      (candidate) => candidate.slug === product.slug,
    );

    if (!catalogProduct) {
      return;
    }

    const safeQuantity = isValidQuantity(quantity) ? quantity : 1;
    const existingItem = cartItems.find(
      (item) => item.product.slug === catalogProduct.slug,
    );

    if (existingItem) {
      cartItems = cartItems.map((item) =>
        item.product.slug === catalogProduct.slug
          ? { ...item, quantity: item.quantity + safeQuantity }
          : item,
      );
    } else {
      cartItems = [...cartItems, { product: catalogProduct, quantity: safeQuantity }];
    }

    persistCart(cartItems);
    emitCartChange();
  };

  const updateQuantity = (slug: string, quantity: number) => {
    const safeQuantity = Math.max(1, Math.floor(quantity));

    cartItems = cartItems.map((item) =>
      item.product.slug === slug ? { ...item, quantity: safeQuantity } : item,
    );

    persistCart(cartItems);
    emitCartChange();
  };

  const removeItem = (slug: string) => {
    cartItems = cartItems.filter((item) => item.product.slug !== slug);

    persistCart(cartItems);
    emitCartChange();
  };

  const clearCart = () => {
    cartItems = [];
    persistCart(cartItems);
    emitCartChange();
  };

  const itemCount = useMemo(
    () => items.reduce((total, item) => total + item.quantity, 0),
    [items],
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (total, item) => total + (item.product.price ?? 0) * item.quantity,
        0,
      ),
    [items],
  );

  const total = subtotal;

  const hasUnpriced = useMemo(
    () => items.some((item) => item.product.price === null),
    [items],
  );

  const value: CartContextValue = {
    items,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
    itemCount,
    subtotal,
    total,
    hasUnpriced,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart doit être utilisé à l'intérieur d'un CartProvider.");
  }

  return context;
}
