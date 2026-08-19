"use client";

import { useState, type FormEvent } from "react";
import { SITE_CONTACT } from "@/lib/contact-config";
import type { SiteSettings } from "@/lib/content-types";

export function ContactForm({ product = "", contact = SITE_CONTACT }: { product?: string; contact?: SiteSettings }) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; text: string } | null>(null);

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setStatus(null);

    try {
      const payload = Object.fromEntries(new FormData(form).entries());
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = await response.json().catch(() => ({}));
      const text = body.message ?? body.error ?? "Không thể gửi yêu cầu lúc này. Vui lòng thử lại.";
      setStatus({ ok: response.ok, text });
      if (response.ok) form.reset();
    } catch {
      setStatus({ ok: false, text: `Kết nối bị gián đoạn. Vui lòng thử lại hoặc gọi hotline ${contact.hotline}.` });
    } finally {
      setBusy(false);
    }
  };

  const fieldClass = "mt-2 min-h-11 w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-3 text-[14px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--brand)]";

  return (
    <form onSubmit={submit} className="space-y-5" aria-busy={busy}>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[14px] font-bold text-[var(--ink)]">
          Họ và tên
          <input className={fieldClass} name="name" required autoComplete="name" placeholder="Nguyễn Văn An" />
        </label>
        <label className="block text-[14px] font-bold text-[var(--ink)]">
          Đơn vị
          <input className={fieldClass} name="company" autoComplete="organization" placeholder="Gia đình hoặc tên công ty" />
        </label>
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-[14px] font-bold text-[var(--ink)]">
          Email
          <input className={fieldClass} type="email" name="email" required autoComplete="email" placeholder="an@email.vn" />
        </label>
        <label className="block text-[14px] font-bold text-[var(--ink)]">
          Số điện thoại
          <input className={fieldClass} type="tel" name="phone" autoComplete="tel" placeholder="09xx xxx xxx" />
        </label>
      </div>
      <label className="block text-[14px] font-bold text-[var(--ink)]">
        Mã sản phẩm
        <input className={fieldClass} name="product" defaultValue={product} placeholder="Ví dụ: HL-TV55U" />
      </label>
      <label className="block text-[14px] font-bold text-[var(--ink)]">
        Nội dung cần tư vấn
        <textarea className={`${fieldClass} min-h-32 py-3`} name="message" rows={6} required minLength={10} placeholder="Loại sản phẩm, diện tích sử dụng, số người dùng và khoảng ngân sách dự kiến" />
      </label>
      <label className="sr-only" aria-hidden="true">
        Website
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={busy}
          className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[15px] font-bold text-white transition-colors hover:bg-[var(--brand-hover)] disabled:cursor-wait disabled:opacity-60"
        >
          {busy ? "Đang gửi yêu cầu" : "Gửi yêu cầu"}
        </button>
        <p className="text-[12px] leading-5 text-[var(--ink-muted)]">Thông tin dùng để phản hồi đúng nhu cầu của bạn.</p>
      </div>
      {status && (
        <p
          className={`rounded-[var(--radius-sm)] border px-3 py-2.5 text-[13px] leading-5 ${
            status.ok
              ? "border-[#b9dfc9] bg-[#edf9f2] text-[#17603e]"
               : "border-[#ebbdc6] bg-[var(--danger-soft)] text-[var(--danger)]"
          }`}
          role={status.ok ? "status" : "alert"}
        >
          {status.text}
        </p>
      )}
    </form>
  );
}
