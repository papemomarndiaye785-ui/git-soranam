import Link from "next/link";
import type { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "light";

interface ButtonProps {
  href: string;
  variant?: ButtonVariant;
  children: ReactNode;
}

const styles: Record<ButtonVariant, string> = {
  primary:
    "bg-brown text-cream hover:bg-brown-light focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
  secondary:
    "border border-brown text-brown hover:bg-brown/5 focus-visible:ring-2 focus-visible:ring-brown focus-visible:ring-offset-2 focus-visible:ring-offset-cream",
  light:
    "bg-cream text-brown hover:bg-beige focus-visible:ring-2 focus-visible:ring-cream focus-visible:ring-offset-2 focus-visible:ring-offset-brown",
};

const base =
  "inline-flex h-12 items-center justify-center rounded-full px-8 text-xs font-medium uppercase tracking-[0.2em] transition-colors focus-visible:outline-none";

export function Button({ href, variant = "primary", children }: ButtonProps) {
  return (
    <Link href={href} className={`${base} ${styles[variant]}`}>
      {children}
    </Link>
  );
}
