import type { Metadata } from "next";
import { Suspense } from "react";
import { CatalogBrowser } from "@/components/catalog-browser";
import { PageIntro } from "@/components/page-intro";
export const metadata: Metadata = { title: "Sản phẩm điện máy", description: "Tìm kiếm và lọc máy lạnh, tivi, tủ lạnh, máy giặt cùng đồ gia dụng theo nhu cầu." };
export default function CatalogPage() {
  return <>
    <PageIntro
      eyebrow="Catalog thiết bị"
      title={<>Tìm đúng thiết bị.<br />Không mất thời gian.</>}
      description="Duyệt theo nhóm sản phẩm, mã SKU hoặc tình trạng cung ứng."
      image="/images/hailan-home-hero.png"
      imageAlt="Không gian sống với các thiết bị điện máy gia đình"
      imagePosition="69% center"
    />
    <section className="catalog-section shell" id="danh-muc"><Suspense><CatalogBrowser /></Suspense></section>
  </>;
}
