import { Suspense } from "react";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { brand } from "@/data/brand";
import { ProductSearch } from "@/components/sections/ProductSearch";

interface BoutiqueContentProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

async function BoutiqueContent({ searchParams }: BoutiqueContentProps) {
  const resolvedSearchParams = await searchParams;
  const categoryParam = resolvedSearchParams.category;
  const categorySlug =
    typeof categoryParam === "string"
      ? categoryParam
      : Array.isArray(categoryParam)
        ? categoryParam[0]
        : undefined;
  const activeCategory = categories.find((c) => c.slug === categorySlug) ?? null;
  const categoryProducts = activeCategory
    ? products.filter((p) => p.category === activeCategory.id)
    : products;

  return (
    <div>
      {/* En-tête éditorial */}
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-28">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
              Tenues africaines
            </p>
            <h1 className="mt-4 font-serif text-5xl text-brown sm:text-6xl">
              Notre boutique
            </h1>
            <p className="mt-5 font-serif text-2xl italic text-brown-light">
              {brand.slogan}
            </p>
            <p className="mt-6 text-base leading-relaxed text-ink/80">
              Découvrez nos boubous, chemises, costumes et ensembles, conçus
              avec élégance et raffinement.
            </p>
          </div>
        </div>
      </section>

      {/* Recherche, filtres, compteur, grille et état vide */}
      <ProductSearch
        products={categoryProducts}
        categories={categories}
        activeCategorySlug={activeCategory?.slug ?? null}
      />
    </div>
  );
}

export default function BoutiquePage(props: PageProps<'/boutique'>) {
  return (
    <Suspense fallback={<div className="bg-cream" aria-hidden="true" />}>
      <BoutiqueContent searchParams={props.searchParams} />
    </Suspense>
  );
}
