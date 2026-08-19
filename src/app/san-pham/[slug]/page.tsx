import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products as seedProducts } from "@/lib/catalog";
import { ProductDetailView } from "@/components/product-detail-view";
import { getStorefrontProducts } from "@/lib/product-repository";
import { getSiteContent } from "@/lib/content-repository";

export const dynamic = "force-dynamic";

export function generateStaticParams() {
  return seedProducts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const catalogProducts = await getStorefrontProducts();
  const product = catalogProducts.find((p) => p.slug === slug || p.id === slug);
  if (!product) {
    return { title: "Không tìm thấy sản phẩm" };
  }
  return {
    title: product.name,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const catalogProducts = await getStorefrontProducts();
  const product = catalogProducts.find((p) => p.slug === slug || p.id === slug);
  const { settings } = getSiteContent();

  if (!product) {
    notFound();
  }

  return <ProductDetailView product={product} catalogProducts={catalogProducts} contact={settings} />;
}
