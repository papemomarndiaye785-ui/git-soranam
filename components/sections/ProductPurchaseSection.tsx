"use client";

import { useState } from "react";
import type { Product } from "@/lib/types";
import { AddToCartButton } from "@/components/sections/AddToCartButton";
import { ProductQuantitySelector } from "@/components/sections/ProductQuantitySelector";

interface ProductPurchaseSectionProps {
  product: Product;
}

export function ProductPurchaseSection({ product }: ProductPurchaseSectionProps) {
  const [quantity, setQuantity] = useState(1);

  return (
    <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
      <ProductQuantitySelector quantity={quantity} onQuantityChange={setQuantity} />
      <AddToCartButton product={product} quantity={quantity} />
    </div>
  );
}
