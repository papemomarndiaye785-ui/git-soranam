import { brand } from "@/data/brand";

export function About() {
  return (
    <section id="apropos" className="bg-cream/60">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-24">
        <div className="mx-auto max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
            L&apos;univers {brand.name}
          </p>
          <h2 className="mt-4 font-serif text-4xl text-brown sm:text-5xl">
            L&apos;élégance africaine
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink/80">
            {brand.description}
          </p>
          <p className="mt-6 font-serif text-2xl italic text-brown-light">
            {brand.slogan}
          </p>
        </div>
      </div>
    </section>
  );
}
