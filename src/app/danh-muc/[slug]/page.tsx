import { Suspense } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { CatalogGridView } from "@/components/catalog-grid-view";
import { PageIntro } from "@/components/page-intro";
import { categories } from "@/lib/catalog";
import { getStorefrontProducts } from "@/lib/product-repository";

export const dynamic = "force-dynamic";

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);
  if (!category) notFound();
  const catalogProducts = await getStorefrontProducts();

  return (
    <>
      <PageIntro
        title={category.name}
        description={category.description}
        image={category.image}
        imageAlt={`Thiết bị ${category.name.toLowerCase()}`}
      >
        <Link href="/danh-muc" className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-[14px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]">
          Xem các danh mục khác
        </Link>
      </PageIntro>
      <Suspense fallback={<div className="shell py-16 text-[14px] text-[var(--ink-muted)]">Đang tải sản phẩm...</div>}>
        <CatalogGridView fixedCategory={slug} compact catalogProducts={catalogProducts} />
      </Suspense>
    </>
  );
}
