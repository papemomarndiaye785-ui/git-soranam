import { brand } from "@/data/brand";

interface PlaceholderImageProps {
  alt: string;
  className?: string;
}

/**
 * Image de repli quand aucune photo n'est disponible.
 */
export function PlaceholderImage({ alt, className = "" }: PlaceholderImageProps) {
  return (
    <div
      className={`flex items-center justify-center bg-beige ${className}`}
      role="img"
      aria-label={alt}
    >
      <span className="font-serif text-3xl font-semibold text-brown-light opacity-40">
        {brand.logoText}
      </span>
    </div>
  );
}
