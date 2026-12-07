"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, X, SearchX } from "lucide-react";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Category, Product } from "@/lib/types";

interface ProductSearchProps {
  products: Product[];
  categories: Category[];
  activeCategorySlug: string | null;
}

export function ProductSearch({
  products,
  categories,
  activeCategorySlug,
}: ProductSearchProps) {
  const [query, setQuery] = useState("");
  const router = useRouter();

  const normalizedQuery = query.trim().toLowerCase();

  const visibleProducts = normalizedQuery
    ? products.filter((product) => {
        const name = product.name.toLowerCase();
        const shortDescription = product.shortDescription?.toLowerCase() ?? "";
        const description = product.description?.toLowerCase() ?? "";
        return (
          name.includes(normalizedQuery) ||
          shortDescription.includes(normalizedQuery) ||
          description.includes(normalizedQuery)
        );
      })
    : products;

  const hasQuery = normalizedQuery.length > 0;

  const resetFilters = () => {
    setQuery("");
    router.push("/boutique");
  };

  const countLabel =
    visibleProducts.length > 1
      ? `${visibleProducts.length} produits`
      : `${visibleProducts.length} produit`;

  return (
    <section className="bg-cream/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        {/* Barre de recherche */}
        <div className="relative max-w-md">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-brown-light"
            aria-hidden="true"
          />
          <input
            type="text"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Rechercher une tenue…"
            aria-label="Rechercher un produit"
            className="h-12 w-full rounded-full border border-beige bg-white pl-12 pr-12 text-sm text-ink outline-none transition-colors placeholder:text-brown-light focus-visible:ring-2 focus-visible:ring-brown"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Effacer la recherche"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-brown-light transition-colors hover:text-brown focus-visible:ring-2 focus-visible:ring-brown"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Filtres par catégorie */}
        <nav aria-label="Catégories du catalogue" className="mt-8">
          <ul className="flex flex-wrap gap-3">
            <li>
              <Link
                href="/boutique"
                className={`inline-flex items-center rounded-full border px-6 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-colors focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
                  activeCategorySlug === null
                    ? "border-brown bg-brown text-cream"
                    : "border-beige text-brown-light hover:border-brown-light hover:text-brown"
                }`}
              >
                Tout voir
              </Link>
            </li>
            {categories.map((category) => {
              const isActive = activeCategorySlug === category.slug;
              return (
                <li key={category.id}>
                  <Link
                    href={`/boutique?category=${category.slug}`}
                    className={`inline-flex items-center rounded-full border px-6 py-2 text-xs font-medium uppercase tracking-[0.15em] transition-colors focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream ${
                      isActive
                        ? "border-brown bg-brown text-cream"
                        : "border-beige text-brown-light hover:border-brown-light hover:text-brown"
                    }`}
                  >
                    {category.name}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Compteur, grille de produits ou état vide */}
        {visibleProducts.length > 0 ? (
          <>
            <p className="mt-10 text-sm text-brown-light">{countLabel}</p>
            <ul className="mt-6 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4">
              {visibleProducts.map((product) => (
                <li key={product.id}>
                  <ProductCard product={product} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="mt-10 flex flex-col items-center px-6 py-16 text-center">
            <SearchX className="h-10 w-10 text-brown-light" aria-hidden="true" />
            <h2 className="mt-5 font-serif text-2xl text-brown">
              Aucun produit trouvé
            </h2>
            <p className="mt-3 max-w-md text-sm text-brown-light">
              Aucune tenue ne correspond à votre recherche. Essayez une autre
              recherche ou réinitialisez les filtres.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full border border-brown px-8 text-xs font-medium uppercase tracking-[0.2em] text-brown transition-colors hover:bg-brown/5 focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              Réinitialiser les filtres
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
