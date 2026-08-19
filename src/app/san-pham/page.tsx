import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogGridView } from "@/components/catalog-grid-view";
import { getStorefrontProducts } from "@/lib/product-repository";

export const metadata: Metadata = {
  title: "Tất cả sản phẩm điện máy cao cấp",
  description: "Duyệt Tivi, Tủ lạnh, Máy giặt, Máy nước nóng, Máy lọc nước, Tủ đông mát, Quạt, Loa, Máy lọc không khí, Máy lạnh, Gia dụng và thiết bị chăm sóc cá nhân tại Điện Máy Hải Lan.",
};

export const dynamic = "force-dynamic";

export default async function CatalogPage() {
  const catalogProducts = await getStorefrontProducts();

  return (
    <Suspense fallback={<div className="shell py-24 text-center">Đang tải danh mục sản phẩm...</div>}>
      <CatalogGridView catalogProducts={catalogProducts} />
    </Suspense>
  );
}
