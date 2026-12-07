import { Button } from "@/components/ui/Button";

export function Cta() {
  return (
    <section className="bg-brown text-cream">
      <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-serif text-4xl text-cream sm:text-5xl">
            Toutes nos tenues vous attendent
          </h2>
          <p className="mt-6 text-base leading-relaxed text-cream/80">
            Parcourez nos collections et laissez-vous séduire par une tenue
            africaine qui sublimera votre style.
          </p>
          <div className="mt-10 flex justify-center">
            <Button href="/boutique" variant="light">
              Découvrir la boutique
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
