import Link from "next/link";
import type { Product } from "@/lib/types";
import { categories } from "@/data/categories";
import { ProductImage } from "@/components/ui/ProductImage";
import { formatPrice } from "@/lib/format";

interface ProductCardProps {
  product: Product;
  /** `sizes` transmis à next/image (doit correspondre à la grille parente). */
  sizes?: string;
}

export function ProductCard({ product, sizes }: ProductCardProps) {
  const category = categories.find((c) => c.id === product.category);

  return (
    <Link
      href={`/boutique/${product.slug}`}
      className="group block"
      aria-label={`Découvrir le produit ${product.name}`}
    >
      <div className="relative aspect-square w-full overflow-hidden border border-beige bg-beige transition-shadow duration-300 group-hover:shadow-md">
        <ProductImage src={product.image} alt={product.name} sizes={sizes} />
      </div>
      <div className="mt-5 text-center">
        <h3 className="font-serif text-xl text-brown">{product.name}</h3>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-brown-light">
          {product.series ?? category?.name ?? product.category}
        </p>
        <p className="mt-2 text-sm font-medium text-brown">
          {formatPrice(product.price, product.currency)}
        </p>
      </div>
    </Link>
  );
}
