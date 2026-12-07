import { brand } from "@/data/brand";
import { ProductImage } from "@/components/ui/ProductImage";
import { products } from "@/data/products";
import { Button } from "@/components/ui/Button";

export function Hero() {
  const heroImage = products.find((p) => p.image)?.image ?? null;

  return (
    <section className="bg-cream">
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-28 lg:grid-cols-2 lg:gap-20">
        <div className="max-w-xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
            Tenues africaines d&apos;exception
          </p>
          <h1 className="mt-5 font-serif text-6xl font-medium leading-[0.95] tracking-tight text-brown sm:text-7xl">
            {brand.name}
          </h1>
          <p className="mt-5 font-serif text-2xl italic text-brown-light">
            {brand.slogan}
          </p>
          <p className="mt-7 max-w-md text-base leading-relaxed text-ink/80">
            {brand.description}
          </p>
          <div className="mt-12 flex flex-col gap-4 sm:flex-row">
            <Button href="/boutique" variant="primary">
              Découvrir la boutique
            </Button>
            <Button href="/#categories" variant="secondary">
              Explorer nos collections
            </Button>
          </div>
        </div>
        <div className="mx-auto w-full max-w-md lg:mx-0">
          <div className="relative aspect-square w-full border border-brown-light/40 bg-beige">
            <ProductImage
              src={heroImage}
              alt={`Tenue africaine ${brand.name}`}
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              className="h-full w-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
