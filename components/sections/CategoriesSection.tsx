import Link from "next/link";
import { categories } from "@/data/categories";
import { products } from "@/data/products";
import { ProductImage } from "@/components/ui/ProductImage";

export function CategoriesSection() {
  return (
    <section id="categories" className="bg-cream/60">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
            Les collections
          </p>
          <h2 className="mt-4 font-serif text-4xl text-brown sm:text-5xl">
            Explorez nos univers
          </h2>
          <p className="mt-5 text-base leading-relaxed text-ink/80">
            {categories.length} séries de tenues africaines, une seule obsession :
            l&apos;élégance jusque dans le détail.
          </p>
        </div>
        <ul className="mt-14 grid grid-cols-2 gap-x-8 gap-y-12 sm:grid-cols-3 lg:grid-cols-4">
          {categories.map((category) => {
            const sample = products.find(
              (p) => p.category === category.id && p.image,
            );
            return (
              <li key={category.id}>
                <Link
                  href={`/boutique?category=${category.slug}`}
                  className="group flex flex-col items-center text-center"
                >
                  <div className="relative h-24 w-24 overflow-hidden rounded-full border border-beige bg-beige">
                    <ProductImage
                      src={sample?.image ?? null}
                      alt={category.name}
                      sizes="96px"
                      className="rounded-full"
                    />
                  </div>
                  <h3 className="mt-5 font-serif text-xl text-brown">
                    {category.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-brown-light">
                    {category.description}
                  </p>
                  <span className="mt-4 text-xs font-medium uppercase tracking-[0.2em] text-brown-light transition-colors group-hover:text-brown">
                    Découvrir
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
