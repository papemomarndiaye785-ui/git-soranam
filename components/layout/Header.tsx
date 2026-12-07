"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { useCart } from "@/components/providers/CartProvider";

const NAV_ITEMS = [
  { label: "Accueil", href: "/" },
  { label: "Boutique", href: "/boutique" },
  { label: "Nos collections", href: "/#categories" },
  { label: "À propos", href: "/#apropos" },
  { label: "Contact", href: "/contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { itemCount } = useCart();

  const isActive = (href: string) => {
    if (href === "/" || href.startsWith("/#")) {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const closeMenu = () => setOpen(false);

  const navLinkClass = (href: string) => {
    const base =
      "block py-4 text-xs font-medium uppercase tracking-[0.15em] transition-colors focus-visible:underline focus-visible:underline-offset-4";
    if (isActive(href)) {
      return `${base} text-brown`;
    }
    return `${base} text-brown-light hover:text-brown`;
  };

  return (
    <header className="sticky top-0 z-50 border-b border-beige bg-cream/90 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 sm:py-4">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={
                    isActive(item.href)
                      ? "text-brown transition-colors hover:text-brown-light focus-visible:underline focus-visible:underline-offset-4"
                      : "text-brown-light transition-colors hover:text-brown focus-visible:underline focus-visible:underline-offset-4"
                  }
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="/panier"
            aria-label={
              itemCount > 0
                ? `Panier, ${itemCount} article${itemCount > 1 ? "s" : ""}`
                : "Panier"
            }
            className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-brown transition-colors hover:bg-beige focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
          >
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            {itemCount > 0 ? (
              <span
                aria-hidden="true"
                className="absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-brown px-1 text-[10px] font-medium leading-none text-cream"
              >
                {itemCount}
              </span>
            ) : null}
          </Link>
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full text-brown transition-colors hover:bg-beige focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream md:hidden"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
      {open && (
        <div className="border-t border-beige bg-cream md:hidden">
          <nav id="mobile-navigation" aria-label="Navigation mobile">
            <ul className="flex flex-col px-4 pb-2">
              {NAV_ITEMS.map((item) => (
                <li key={item.href} className="border-b border-beige/60 last:border-b-0">
                  <Link
                    href={item.href}
                    onClick={closeMenu}
                    className={navLinkClass(item.href)}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
