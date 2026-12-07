"use client";

import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import type { Product } from "@/lib/types";
import { useCart } from "@/components/providers/CartProvider";

interface AddToCartButtonProps {
  product: Product;
  quantity?: number;
}

export function AddToCartButton({
  product,
  quantity = 1,
}: AddToCartButtonProps) {
  const { addItem } = useCart();
  const [isAdded, setIsAdded] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, []);

  const handleAddToCart = () => {
    addItem(product, quantity);
    setIsAdded(true);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    timeoutRef.current = setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <>
      <button
        type="button"
        onClick={handleAddToCart}
        className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brown px-8 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-brown-light focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
      >
        {isAdded ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            Ajouté
          </>
        ) : (
          "Ajouter au panier"
        )}
      </button>
      {isAdded ? (
        <span aria-live="polite" className="sr-only">
          {`${product.name} ajouté au panier`}
        </span>
      ) : null}
    </>
  );
}
