import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { ApplianceCategories } from "@/components/appliance-categories";
import { PageIntro } from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Danh mục sản phẩm",
  description: "Duyệt các nhóm điện máy gia đình trong catalog Hải Lan.",
};

export default function CategoriesPage() {
  return (
    <>
      <PageIntro
        title={<>Điện máy cho mọi không gian.</>}
        description="Chọn nhóm thiết bị theo nhu cầu thực tế, sau đó kiểm tra từng model, giá và tình trạng hàng."
        image="/images/hailan-home-hero.png"
        imageAlt="Không gian sống hiện đại với các thiết bị điện máy"
        imagePosition="70% center"
      >
        <Link
          href="/san-pham"
          className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[var(--brand-hover)]"
        >
          Xem tất cả sản phẩm
          <ArrowRight size={17} weight="bold" />
        </Link>
      </PageIntro>

      <section className="shell py-14 md:py-16" aria-labelledby="categories-heading">
        <div className="mb-7 max-w-2xl">
          <h2 id="categories-heading" className="text-2xl font-extrabold text-[var(--ink)]">Danh mục đang có tại Hải Lan</h2>
          <p className="mt-2 text-[14px] leading-6 text-[var(--ink-muted)]">Mỗi nhóm dẫn đến trang lọc sẵn để bạn xem các model liên quan.</p>
        </div>
        <ApplianceCategories />
      </section>

      <section className="border-y border-[var(--line)] bg-[var(--surface-muted)] py-10">
        <div className="shell flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-[var(--ink)]">Chưa rõ nên bắt đầu từ đâu?</h2>
            <p className="mt-1 text-[14px] text-[var(--ink-muted)]">Gửi nhu cầu sử dụng và khoảng ngân sách để nhận gợi ý phù hợp.</p>
          </div>
          <Link href="/lien-he" className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-[14px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)]">
            Gửi yêu cầu tư vấn
          </Link>
        </div>
      </section>
    </>
  );
}
