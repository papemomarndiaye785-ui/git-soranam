import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { brand } from "@/data/brand";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contacter ${brand.name} — tenues africaines.`,
};

export default function ContactPage() {
  const whatsappNumber = brand.whatsappNumber.replace(/[\s+\-()]/g, "").trim();
  const hasWhatsapp = /^\d{8,15}$/.test(whatsappNumber);

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-24">
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
          Contact
        </p>
        <h1 className="mt-4 font-serif text-5xl text-brown sm:text-6xl">
          Parlons de votre tenue
        </h1>
        <p className="mt-6 text-base leading-relaxed text-ink/80">
          Une question sur un modèle, une taille ou une commande ? Contactez
          {` ${brand.name}`}. Les coordonnées ci-dessous sont à renseigner par
          l&apos;équipe.
        </p>

        <ul className="mt-12 flex flex-col gap-5">
          {hasWhatsapp ? (
            <li>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 text-brown transition-colors hover:text-brown-light"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                Commander / écrire sur WhatsApp
              </a>
            </li>
          ) : null}
          <li>
            <a
              href={`tel:${brand.contact.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center gap-3 text-brown transition-colors hover:text-brown-light"
            >
              <Phone className="h-5 w-5" aria-hidden="true" />
              {brand.contact.phone}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${brand.contact.email}`}
              className="inline-flex items-center gap-3 text-brown transition-colors hover:text-brown-light"
            >
              <Mail className="h-5 w-5" aria-hidden="true" />
              {brand.contact.email}
            </a>
          </li>
          <li className="inline-flex items-center gap-3 text-brown-light">
            <MapPin className="h-5 w-5" aria-hidden="true" />
            {brand.contact.address}
          </li>
        </ul>
      </div>
    </section>
  );
}
