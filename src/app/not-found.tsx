import Link from "next/link";
import { ArrowLeft, MagnifyingGlass } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[55dvh] flex-col items-center justify-center py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-[var(--radius)] bg-[var(--brand-soft)] text-[var(--brand)]">
        <MagnifyingGlass size={28} weight="bold" />
      </div>
      <p className="mt-5 text-[12px] font-extrabold text-[var(--brand)]">404</p>
      <h1 className="mt-2 text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">Không tìm thấy trang này</h1>
      <p className="mt-2 max-w-md text-[14px] leading-6 text-[var(--ink-muted)]">
        Nội dung có thể đã được chuyển hoặc đường dẫn chưa chính xác.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 text-[14px] font-bold text-white hover:bg-[var(--brand-hover)]">
          <ArrowLeft size={17} weight="bold" />
          Về trang chủ
        </Link>
        <Link href="/san-pham" className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-[14px] font-bold text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)]">
          Xem sản phẩm
        </Link>
      </div>
    </section>
  );
}
