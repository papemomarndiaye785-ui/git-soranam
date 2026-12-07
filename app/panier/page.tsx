import type { Metadata } from "next";
import { CartView } from "@/components/sections/CartView";

export const metadata: Metadata = {
  title: "Panier",
};

export default function CartPage() {
  return <CartView />;
}
