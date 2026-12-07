import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import type { Metadata } from "next";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { brand } from "@/data/brand";
import { ProductPurchaseSection } from "@/components/sections/ProductPurchaseSection";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductImage } from "@/components/ui/ProductImage";
import { formatPrice } from "@/lib/format";

export async function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata(
  props: PageProps<'/boutique/[slug]'>,
): Promise<Metadata> {
  const { slug } = await props.params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Boutique",
      description: brand.description,
    };
  }

  return {
    title: product.name,
    description: product.description,
  };
}

export default function ProductPage(props: PageProps<'/boutique/[slug]'>) {
  return (
    <Suspense fallback={null}>
      <ProductPageContent params={props.params} />
    </Suspense>
  );
}

async function ProductPageContent(props: Pick<PageProps<'/boutique/[slug]'>, 'params'>) {
  const { slug } = await props.params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const category = categories.find((c) => c.id === product.category) ?? null;

  const suggestions = [
    ...products.filter(
      (p) => p.slug !== product.slug && p.category === product.category,
    ),
    ...products.filter(
      (p) => p.slug !== product.slug && p.category !== product.category,
    ),
  ]
    .filter((p, index, arr) => arr.findIndex((x) => x.slug === p.slug) === index)
    .slice(0, 4);

  return (
    <div>
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <nav aria-label="Fil d'Ariane" className="mb-10">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-[0.15em] text-brown-light">
              <li>
                <Link href="/" className="transition-colors hover:text-brown">
                  Accueil
                </Link>
              </li>
              <li>
                <Link
                  href="/boutique"
                  className="transition-colors hover:text-brown"
                >
                  Boutique
                </Link>
              </li>
              {category ? (
                <li>
                  <Link
                    href={`/boutique?category=${category.slug}`}
                    className="transition-colors hover:text-brown"
                  >
                    {category.name}
                  </Link>
                </li>
              ) : null}
              <li aria-current="page" className="text-brown">
                {product.name}
              </li>
            </ol>
          </nav>

          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="relative aspect-square w-full overflow-hidden border border-beige bg-beige">
                <ProductImage
                  src={product.image}
                  alt={product.name}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                  className="h-full w-full"
                />
              </div>
            </div>
            <div>
              {category ? (
                <Link
                  href={`/boutique?category=${category.slug}`}
                  className="text-xs font-medium uppercase tracking-[0.2em] text-brown-light transition-colors hover:text-brown"
                >
                  {category.name}
                </Link>
              ) : null}
              <h1 className="mt-4 font-serif text-4xl text-brown sm:text-5xl">
                {product.name}
              </h1>
              {product.reference ? (
                <p className="mt-3 text-xs uppercase tracking-[0.2em] text-brown-light">
                  Réf. {product.reference}
                </p>
              ) : null}
              <p className="mt-4 font-serif text-3xl text-brown">
                {formatPrice(product.price, product.currency)}
              </p>
              {product.price === null ? (
                <p className="mt-2 text-sm leading-relaxed text-brown-light">
                  Le prix n&apos;est pas indiqué sur le modèle : il sera discuté
                  sur WhatsApp après votre commande.
                </p>
              ) : null}
              <p className="mt-6 text-base leading-relaxed text-ink/80">
                {product.description}
              </p>
              {product.inStock ? (
                <p className="mt-4 text-sm text-brown-light">En stock</p>
              ) : null}
              <ProductPurchaseSection product={product} />
            </div>
          </div>
        </div>
      </section>

      {/* F. Marque */}
      <section className="bg-beige/30">
        <div className="mx-auto max-w-6xl px-4 py-12 text-center sm:px-6">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
            {brand.name}
          </p>
          <p className="mt-3 font-serif text-2xl italic text-brown-light">
            {brand.slogan}
          </p>
        </div>
      </section>

      {/* G. Autres produits */}
      {suggestions.length > 0 ? (
        <section className="bg-cream/60">
          <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <h2 className="text-center font-serif text-3xl text-brown">
              Vous pourriez aussi aimer
            </h2>
            <ul className="mt-10 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-4">
              {suggestions.map((suggestion) => (
                <li key={suggestion.id}>
                  <ProductCard product={suggestion} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}
    </div>
  );
}
