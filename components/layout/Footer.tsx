import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import { brand } from "@/data/brand";
import { Logo } from "@/components/ui/Logo";

const CURRENT_YEAR = new Date().getFullYear();

const FOOTER_NAV = [
  { label: "Accueil", href: "/" },
  { label: "Boutique", href: "/boutique" },
  { label: "Nos collections", href: "/#categories" },
  { label: "À propos", href: "/#apropos" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const socials: Array<{ name: string; href: string }> = [];
  if (brand.social.instagram) {
    socials.push({ name: "Instagram", href: brand.social.instagram });
  }
  if (brand.social.facebook) {
    socials.push({ name: "Facebook", href: brand.social.facebook });
  }
  if (brand.social.tiktok) {
    socials.push({ name: "TikTok", href: brand.social.tiktok });
  }

  return (
    <footer className="mt-auto border-t border-beige bg-beige/50">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-12 md:grid-cols-3">
          <div className="flex flex-col items-center gap-4 text-center md:items-start md:text-left">
            <Logo />
            <p className="font-serif text-lg italic text-brown-light">
              {brand.slogan}
            </p>
            <p className="inline-flex items-center gap-2 text-xs text-brown-light">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              {brand.contact.address}
            </p>
          </div>
          <nav
            aria-label="Navigation pied de page"
            className="flex flex-col items-center gap-3 md:items-start"
          >
            <h2 className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
              Navigation
            </h2>
            <ul className="flex flex-col items-center gap-2 md:items-start">
              {FOOTER_NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-brown transition-colors hover:text-brown-light"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex flex-col items-center gap-6 md:items-start">
            <h2 className="text-xs font-medium uppercase tracking-[0.3em] text-brown-light">
              Contact
            </h2>
            <a
              href={`mailto:${brand.contact.email}`}
              className="inline-flex items-center gap-2 text-sm text-brown transition-colors hover:text-brown-light"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {brand.contact.email}
            </a>
            {socials.length > 0 && (
              <div className="flex items-center gap-6">
                {socials.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs uppercase tracking-[0.2em] text-brown transition-colors hover:text-brown-light"
                  >
                    {social.name}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="mt-12 border-t border-beige pt-8 text-center">
          <p className="text-xs text-brown-light">
            © {CURRENT_YEAR} {brand.name}. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
