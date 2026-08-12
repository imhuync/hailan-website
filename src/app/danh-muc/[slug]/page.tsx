import { Suspense } from "react";
import { notFound } from "next/navigation";
import { categories } from "@/lib/catalog";
import { CatalogBrowser } from "@/components/catalog-browser";
import { PageIntro } from "@/components/page-intro";

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();

  return <>
    <PageIntro
      eyebrow="Danh mục"
      title={category.name}
      description={category.description}
      image="/images/hailan-home-hero.png"
      imageAlt={`Không gian gia đình sử dụng ${category.name.toLowerCase()}`}
      imagePosition="69% center"
    />
    <section className="catalog-section shell"><Suspense><CatalogBrowser fixedCategory={slug} /></Suspense></section>
  </>;
}
