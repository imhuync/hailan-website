import type { Metadata } from "next";
import Link from "next/link";
import { ApplianceCategories } from "@/components/appliance-categories";
import { CategoryArchives } from "@/components/category-archives";
import { ArrowIcon } from "@/components/icons";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Danh mục sản phẩm",
  description: "Duyệt các nhóm điện máy gia đình trong catalog Hải Lan.",
};

export default function CategoriesPage() {
  return (
    <>
      <PageIntro
        eyebrow="Danh mục sản phẩm"
        title={<>Điện máy cho<br />mọi không gian.</>}
        description="Chọn nhóm thiết bị theo nhu cầu thực tế của gia đình."
        image="/images/hailan-home-hero.png"
        imageAlt="Phòng khách hiện đại với máy lạnh, tivi và máy lọc không khí"
        imagePosition="70% center"
      >
        <Link className="button button-primary" href="/san-pham">Xem tất cả sản phẩm <ArrowIcon /></Link>
      </PageIntro>

      <section className="category-page-index shell" aria-label="Các nhóm điện máy">
        <ApplianceCategories />
      </section>

      <section className="category-section category-archive-section category-page-archive shell">
        <div className="category-archive-heading"><h2>Kho danh mục.</h2><p>Duyệt theo nhu cầu sử dụng, sau đó so sánh các thông tin quan trọng.</p></div>
        <CategoryArchives />
      </section>
    </>
  );
}
