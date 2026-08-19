import type { Product } from "@/lib/catalog";
import { RetailProductCard } from "./retail-product-card";

export function ProductCard({ product }: { product: Product }) {
  return <RetailProductCard product={product} />;
}
