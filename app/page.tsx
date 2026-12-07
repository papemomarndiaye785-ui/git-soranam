import { Hero } from "@/components/sections/Hero";
import { CategoriesSection } from "@/components/sections/CategoriesSection";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { About } from "@/components/sections/About";
import { Cta } from "@/components/sections/Cta";

export default function Home() {
  return (
    <div>
      <Hero />
      <CategoriesSection />
      <FeaturedProducts />
      <About />
      <Cta />
    </div>
  );
}
