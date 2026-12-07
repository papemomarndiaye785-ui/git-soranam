import Image from "next/image";
import Link from "next/link";
import { brand } from "@/data/brand";

const LOGO_SRC = "/git-soranam/images/soranam-prestige-logo.jpeg";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={brand.name}>
      <span className="relative flex h-10 w-[68px] shrink-0 items-center justify-center overflow-hidden rounded-md border border-beige bg-cream">
        <Image
          src={LOGO_SRC}
          alt={brand.name}
          fill
          sizes="68px"
          className="object-contain"
          quality={100}
          priority
        />
      </span>
      <span className="font-serif text-xl tracking-wide text-brown">
        {brand.name}
      </span>
    </Link>
  );
}
