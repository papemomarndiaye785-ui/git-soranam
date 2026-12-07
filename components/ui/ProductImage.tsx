import Image from "next/image";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

interface ProductImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  /** `sizes` transmis à next/image. */
  sizes?: string;
  priority?: boolean;
  /** `quality` transmis à next/image (100 = netteté maximale). */
  quality?: number;
}

/**
 * Photo produit avec repli sur l'image de remplacement.
 * Le conteneur parent doit être `relative` et dimensionné (ex. aspect-square).
 */
export function ProductImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  priority = false,
  quality = 100,
}: ProductImageProps) {
  if (!src) {
    return <PlaceholderImage alt={alt} className={`absolute inset-0 ${className}`} />;
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={`object-contain ${className}`}
    />
  );
}
