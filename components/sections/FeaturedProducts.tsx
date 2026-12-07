import { products } from "@/data/products";
import { ProductCard } from "@/components/ui/ProductCard";
import { Button } from "@/components/ui/Button";

export function FeaturedProducts() {
  const featuredProducts = products.filter((product) => product.featured).slice(0, 4);
  const shown = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);

  return (
    <section className="border-t border-beige bg-beige/30">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
              Les essentiels
            </p>
            <h2 className="mt-4 font-serif text-4xl text-brown sm:text-5xl">
              Tenues à découvrir
            </h2>
            <p className="mt-5 text-base leading-relaxed text-ink/80">
              Une sélection de nos boubous, chemises, costumes et ensembles
              signature, pour une élégance africaine au quotidien.
            </p>
          </div>
          <Button href="/boutique" variant="secondary">
            Découvrir toute la boutique
          </Button>
        </div>
        <ul className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {shown.map((product) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
