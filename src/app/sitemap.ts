import type { MetadataRoute } from "next";
import { articles } from "@/lib/articles";
import { categories } from "@/lib/catalog";
import { getStorefrontProducts } from "@/lib/product-repository";

const baseUrl = "https://dienmayhailan.vn";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getStorefrontProducts();
  const pages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${baseUrl}/san-pham`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${baseUrl}/danh-muc`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${baseUrl}/chon-combo`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${baseUrl}/tin-tuc`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${baseUrl}/gioi-thieu`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/lien-he`, changeFrequency: "monthly", priority: 0.6 },
  ];

  return [
    ...pages,
    ...categories.map((category) => ({ url: `${baseUrl}/danh-muc/${category.slug}`, changeFrequency: "weekly" as const, priority: 0.7 })),
    ...products.map((product) => ({ url: `${baseUrl}/san-pham/${product.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...articles.map((article) => ({ url: `${baseUrl}/tin-tuc/${article.slug}`, changeFrequency: "monthly" as const, priority: 0.5 })),
  ];
}
