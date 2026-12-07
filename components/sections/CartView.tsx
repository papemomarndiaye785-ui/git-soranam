"use client";

import { useState } from "react";
import { MessageCircle, ShoppingBag, Trash2 } from "lucide-react";
import { categories } from "@/data/categories";
import { brand } from "@/data/brand";
import { useCart } from "@/components/providers/CartProvider";
import { ProductQuantitySelector } from "@/components/sections/ProductQuantitySelector";
import { Button } from "@/components/ui/Button";
import { ProductImage } from "@/components/ui/ProductImage";
import { formatAmount, formatPrice } from "@/lib/format";
import type { CartItem } from "@/lib/types";

function buildWhatsAppOrderMessage(items: CartItem[], brandName: string): string {
  const totalItems = items.reduce((total, item) => total + item.quantity, 0);
  const totalAmount = items.reduce(
    (total, item) => total + (item.product.price ?? 0) * item.quantity,
    0,
  );
  const hasUnpriced = items.some((item) => item.product.price === null);
  const currency = items.find((item) => item.product.currency)?.product.currency ?? "FCFA";
  const formattedTotal = totalAmount.toLocaleString("fr-FR");

  const lines: string[] = [
    `Bonjour ${brandName} !`,
    "",
    "Je souhaite passer une commande.",
    "",
    "MA COMMANDE",
    "",
  ];

  items.forEach((item, index) => {
    const price = item.product.price;
    const head = [`${index + 1}. ${item.product.name}`];
    if (item.product.reference) {
      head.push(`   Référence : ${item.product.reference}`);
    }
    if (price === null) {
      lines.push(
        ...head,
        `   Quantité : ${item.quantity}`,
        "   Prix : sur demande",
        "",
      );
    } else {
      lines.push(
        ...head,
        `   Quantité : ${item.quantity}`,
        `   Prix unitaire : ${price.toLocaleString("fr-FR")} ${item.product.currency}`,
        `   Sous-total : ${(price * item.quantity).toLocaleString("fr-FR")} ${item.product.currency}`,
        "",
      );
    }
  });

  const cleaned = lines;
  cleaned.push(
    "RÉCAPITULATIF",
    "",
    `Nombre total d'articles : ${totalItems}`,
  );

  if (hasUnpriced) {
    if (totalAmount > 0) {
      cleaned.push(`Montant total (articles tarifés) : ${formattedTotal} ${currency}`);
    }
    cleaned.push(
      "Le prix n'est pas indiqué sur les modèles : les discussions sur les prix se feront sur WhatsApp après votre commande.",
    );
  } else {
    cleaned.push(`Montant total : ${formattedTotal} ${currency}`);
  }

  cleaned.push(
    "",
    "Merci de me confirmer la disponibilité, les tailles, les prix et les modalités de livraison.",
  );

  return cleaned.join("\n");
}

export function CartView() {
  const { items, itemCount, subtotal, hasUnpriced, updateQuantity, removeItem } = useCart();
  const [whatsappContactMessage, setWhatsappContactMessage] = useState<
    string | null
  >(null);

  const handleOrderViaWhatsApp = () => {
    if (items.length === 0) {
      return;
    }

    const rawNumber = brand.whatsappNumber;
    const normalizedNumber = rawNumber.replace(/[\s+\-()]/g, "").trim();
    const isValidNumber = /^\d{8,15}$/.test(normalizedNumber);

    if (!isValidNumber) {
      setWhatsappContactMessage(
        "Le numéro WhatsApp de la boutique n'est pas encore renseigné. Merci de contacter le responsable du site pour passer votre commande.",
      );
      return;
    }

    const message = buildWhatsAppOrderMessage(items, brand.name);
    window.open(
      `https://wa.me/${normalizedNumber}?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer",
    );
    setWhatsappContactMessage(null);
  };

  if (items.length === 0) {
    return (
      <section className="bg-cream">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-28">
          <div className="flex flex-col items-center px-6 py-20 text-center sm:py-28">
            <span className="flex h-16 w-16 items-center justify-center rounded-full border border-beige bg-beige">
              <ShoppingBag className="h-7 w-7 text-brown-light" aria-hidden="true" />
            </span>
            <h1 className="mt-6 font-serif text-4xl text-brown sm:text-5xl">
              Votre panier est vide
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-brown-light">
              Aucune tenue pour l&apos;instant. Découvrez nos boubous, chemises,
              costumes et ensembles, puis revenez y ajouter vos modèles préférés.
            </p>
            <div className="mt-10">
              <Button href="/boutique" variant="primary">
                Découvrir la boutique
              </Button>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const currency = items.find((item) => item.product.currency)?.product.currency ?? "FCFA";
  const subtotalLabel = formatAmount(subtotal);
  const showSubtotal = subtotal > 0 || !hasUnpriced;

  return (
    <section className="bg-cream">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="max-w-2xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
            Votre sélection
          </p>
          <h1 className="mt-4 font-serif text-5xl text-brown">Votre panier</h1>
          <p className="mt-4 text-sm uppercase tracking-[0.2em] text-brown-light">
            {itemCount} article{itemCount > 1 ? "s" : ""}
          </p>
        </div>

        <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
          <ul className="flex flex-col">
            {items.map((item) => {
              const category = categories.find(
                (candidate) => candidate.id === item.product.category,
              );
              const lineSubtotal =
                item.product.price === null ? null : item.product.price * item.quantity;

              return (
                <li
                  key={item.product.id}
                  className="flex gap-6 border-b border-beige pb-6 sm:gap-8"
                >
                  <div className="relative aspect-square w-24 shrink-0 overflow-hidden border border-beige bg-beige sm:w-28">
                    <ProductImage
                      src={item.product.image}
                      alt={item.product.name}
                      sizes="(max-width: 640px) 96px, 112px"
                      className="h-full w-full"
                    />
                  </div>
                  <div className="flex flex-1 flex-col">
                    <h3 className="font-serif text-2xl text-brown">
                      {item.product.name}
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.2em] text-brown-light">
                      {item.product.series ?? category?.name ?? item.product.category}
                    </p>
                    {item.product.reference ? (
                      <p className="mt-1 text-xs text-brown-light">
                        Réf. {item.product.reference}
                      </p>
                    ) : null}
                    <p className="mt-2 text-sm font-medium text-brown">
                      {formatPrice(item.product.price, item.product.currency)}
                    </p>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <ProductQuantitySelector
                        quantity={item.quantity}
                        onQuantityChange={(nextQuantity) =>
                          updateQuantity(item.product.slug, nextQuantity)
                        }
                      />
                      <button
                        type="button"
                        onClick={() => removeItem(item.product.slug)}
                        aria-label={`Retirer ${item.product.name} du panier`}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brown-light transition-colors hover:text-brown focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="mt-3 font-serif text-lg text-brown">
                      {lineSubtotal === null
                        ? "Sous-total : sur demande"
                        : `Sous-total : ${formatPrice(lineSubtotal, item.product.currency)}`}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>

          <aside className="h-fit self-start border border-beige bg-beige/30 p-8 sm:p-10">
            <h2 className="font-serif text-3xl text-brown">Récapitulatif</h2>
            <dl className="mt-6 flex flex-col">
              <div className="flex items-center justify-between gap-4 border-b border-beige pb-4">
                <dt className="text-sm text-brown-light">Articles</dt>
                <dd className="font-medium text-brown">{itemCount}</dd>
              </div>
              <div className="flex items-center justify-between gap-4 border-b border-beige pb-4">
                <dt className="text-sm text-brown-light">Sous-total</dt>
                <dd className="font-medium text-brown">
                  {showSubtotal && subtotalLabel !== null
                    ? `${subtotalLabel} ${currency}`
                    : "Sur demande"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-4 pt-4">
                <dt className="text-sm text-brown-light">Total</dt>
                <dd className="font-serif text-2xl text-brown">
                  {showSubtotal && subtotalLabel !== null
                    ? `${subtotalLabel} ${currency}`
                    : "Sur demande"}
                </dd>
              </div>
            </dl>
            {hasUnpriced ? (
              <p className="mt-4 text-xs leading-relaxed text-brown-light">
                Le prix n&apos;est pas indiqué sur les modèles : il sera discuté
                sur WhatsApp après votre commande.
              </p>
            ) : null}
            <p className="mt-6 text-xs leading-relaxed text-brown-light">
              Les tailles, les prix et les modalités de livraison seront
              confirmés lors de la commande.
            </p>
            <div className="mt-8 flex flex-col gap-4">
              <Button href="/boutique" variant="secondary">
                Continuer mes achats
              </Button>
              <button
                type="button"
                onClick={handleOrderViaWhatsApp}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-brown px-8 text-xs font-medium uppercase tracking-[0.2em] text-cream transition-colors hover:bg-brown-light focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Commander via WhatsApp
              </button>
              {whatsappContactMessage ? (
                <p aria-live="polite" className="text-sm text-brown-light">
                  {whatsappContactMessage}
                </p>
              ) : null}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
