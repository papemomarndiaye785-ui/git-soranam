import Image from "next/image";
import { PlaceholderImage } from "@/components/ui/PlaceholderImage";

interface ProductImageProps {
  src?: string | null;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  quality?: number;
}

const BASE_PATH = "/git-soranam";

export function ProductImage({
  src,
  alt,
  className = "",
  sizes = "(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw",
  priority = false,
  quality = 100,
}: ProductImageProps) {
  if (!src) {
    return (
      <PlaceholderImage
        alt={alt}
        className={`absolute inset-0 ${className}`}
      />
    );
  }

  const imageSrc =
    src.startsWith("/") && !src.startsWith(`${BASE_PATH}/`)
      ? `${BASE_PATH}${src}`
      : src;

  return (
    <Image
      src={imageSrc}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      quality={quality}
      className={`object-contain ${className}`}
    />
  );
}