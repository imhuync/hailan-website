"use client";

import { useEffect } from "react";
import { ArrowClockwise, HouseLine } from "@phosphor-icons/react";
import Link from "next/link";

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <section className="shell flex min-h-[55dvh] flex-col items-center justify-center py-16 text-center">
      <div className="flex size-14 items-center justify-center rounded-[var(--radius)] bg-[var(--danger-soft)] text-[var(--danger)]">
        <ArrowClockwise size={28} weight="bold" />
      </div>
      <h1 className="mt-5 text-2xl font-extrabold text-[var(--ink)]">Có lỗi khi tải nội dung</h1>
      <p className="mt-2 max-w-md text-[14px] leading-6 text-[var(--ink-muted)]">Vui lòng thử lại hoặc quay về trang chủ để tiếp tục tìm sản phẩm.</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <button type="button" onClick={() => reset()} className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 text-[14px] font-bold text-white hover:bg-[var(--brand-hover)]">
          <ArrowClockwise size={17} weight="bold" />
          Thử lại
        </button>
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-[14px] font-bold text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)]">
          <HouseLine size={17} weight="bold" />
          Trang chủ
        </Link>
      </div>
    </section>
  );
}
