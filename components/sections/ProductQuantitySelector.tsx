"use client";

import { useState } from "react";
import { Minus, Plus } from "lucide-react";

interface ProductQuantitySelectorProps {
  initialQuantity?: number;
  quantity?: number;
  onQuantityChange?: (quantity: number) => void;
}

export function ProductQuantitySelector({
  initialQuantity = 1,
  quantity: controlledQuantity,
  onQuantityChange,
}: ProductQuantitySelectorProps) {
  const [internalQuantity, setInternalQuantity] = useState(initialQuantity);
  const isControlled =
    controlledQuantity !== undefined && onQuantityChange !== undefined;

  const quantityValue = isControlled ? controlledQuantity : internalQuantity;

  const setQuantity = (next: number) => {
    const safeQuantity = Math.max(1, next);

    if (!isControlled) {
      setInternalQuantity(safeQuantity);
    }

    onQuantityChange?.(safeQuantity);
  };

  const decrease = () => setQuantity(quantityValue - 1);

  const increase = () => setQuantity(quantityValue + 1);

  return (
    <div className="inline-flex items-center gap-3">
      <button
        type="button"
        onClick={decrease}
        disabled={quantityValue <= 1}
        aria-label="Diminuer la quantité"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-brown-light text-brown transition-colors hover:bg-beige focus-visible:ring-2 focus-visible:ring-brown disabled:cursor-not-allowed disabled:opacity-40"
      >
        <Minus className="h-4 w-4" aria-hidden="true" />
      </button>
      <span
        className="min-w-8 text-center font-serif text-xl text-brown"
        aria-live="polite"
      >
        {quantityValue}
      </span>
      <button
        type="button"
        onClick={increase}
        aria-label="Augmenter la quantité"
        className="flex h-10 w-10 items-center justify-center rounded-full border border-brown-light text-brown transition-colors hover:bg-beige focus-visible:ring-2 focus-visible:ring-brown"
      >
        <Plus className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
