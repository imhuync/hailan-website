"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChatCircleDots,
  FacebookLogo,
  EnvelopeSimple,
  Headset,
  PhoneCall,
  TiktokLogo,
  X,
} from "@phosphor-icons/react";
import { SITE_CONTACT } from "@/lib/contact-config";
import type { SiteSettings } from "@/lib/content-types";

function ZaloLogoIcon({ className = "size-8" }: { className?: string }) {
  return (
    <div
      className={`inline-flex items-center justify-center rounded-lg bg-[#0068FF] font-black text-white ${className}`}
      style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
    >
      <span className="text-[12px] font-black tracking-tighter">Zalo</span>
    </div>
  );
}

export function FloatingContact({ contact = SITE_CONTACT }: { contact?: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const containerRef = useRef<HTMLDivElement>(null);

  // Close on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  // Hide on product detail pages where fixed bottom action bar exists
  if (pathname.startsWith("/san-pham/")) return null;

  return (
    <aside
      ref={containerRef}
      aria-label="Kênh liên hệ nhanh"
      className="fixed bottom-20 right-3.5 z-40 flex flex-col items-end gap-2.5 lg:bottom-6 lg:right-6"
    >
      {/* Popover Options Card (Displayed only when clicked) */}
      {open && (
        <div
          id="floating-contact-options"
          className="mb-1 w-[270px] sm:w-[290px] rounded-2xl border border-slate-200/90 bg-white p-3.5 shadow-2xl ring-1 ring-black/5 animate-in fade-in zoom-in-95 duration-200"
          role="dialog"
          aria-label="Tùy chọn liên hệ"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <span className="text-[13px] font-extrabold text-[var(--ink)]">
              Tư vấn Điện máy Hải Lan
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="flex size-6 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              aria-label="Đóng bảng liên hệ"
            >
              <X size={14} weight="bold" />
            </button>
          </div>

          {/* List of Contact Channels */}
          <div className="mt-2.5 space-y-2">
            {/* Hotline Calling */}
            <a
              href={contact.hotlineTel}
              className="group flex items-center gap-3 rounded-xl border border-red-200/80 bg-red-50/70 p-2.5 transition-all hover:bg-red-100/80 hover:shadow-xs active:scale-[0.98]"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[var(--price)] text-white shadow-2xs">
                <PhoneCall size={18} weight="fill" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-red-600">Gọi Hotline (24/7)</p>
                <p className="text-[14px] font-black text-slate-900 group-hover:text-red-700">
                  {contact.hotline}
                </p>
              </div>
            </a>

            {/* Zalo Direct Chat */}
            <a
              href={contact.zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-blue-200/80 bg-blue-50/70 p-2.5 transition-all hover:bg-blue-100/80 hover:shadow-xs active:scale-[0.98]"
            >
              <ZaloLogoIcon className="size-9 shrink-0 shadow-2xs" />
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-[#0068ff]">Chat Zalo tư vấn</p>
                <p className="truncate text-[13.5px] font-bold text-slate-900 group-hover:text-[#0068ff]">
                  Zalo Điện máy Hải Lan
                </p>
              </div>
            </a>

            {/* Facebook Fanpage */}
            <a
              href={contact.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 transition-all hover:border-[#1877F2]/40 hover:bg-[#1877F2]/10 hover:shadow-xs active:scale-[0.98]"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-[#1877F2] text-white shadow-2xs">
                <FacebookLogo size={20} weight="fill" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-slate-500">Facebook Fanpage</p>
                <p className="truncate text-[13px] font-bold text-slate-900 group-hover:text-[#1877F2]">
                  Điện Máy Hải Lan
                </p>
              </div>
            </a>

            {/* TikTok with bright white text on black */}
            <a
              href={contact.tiktokUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl bg-slate-950 p-2.5 text-white transition-all hover:bg-black hover:shadow-xs active:scale-[0.98]"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-black text-white ring-1 ring-white/20">
                <TiktokLogo size={19} weight="fill" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[11px] font-bold text-white/70">Kênh Video TikTok</p>
                <p className="truncate text-[13px] font-extrabold text-white">
                  @dienmayhailan
                </p>
              </div>
            </a>

            {/* Form Request Quotation */}
            <Link
              href="/lien-he"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--brand)] bg-[var(--brand-soft)]/60 py-2 text-[12.5px] font-bold text-[var(--brand)] transition-colors hover:bg-[var(--brand-soft)]"
            >
              <EnvelopeSimple size={16} weight="bold" />
              <span>Gửi yêu cầu báo giá dự toán</span>
            </Link>
          </div>
        </div>
      )}

      {/* Main Single Floating Trigger Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? "Đóng menu liên hệ" : "Mở kênh liên hệ"}
        aria-expanded={open}
        aria-controls="floating-contact-options"
        className={`group relative flex size-13 sm:size-14 items-center justify-center rounded-full shadow-[0_6px_22px_rgba(69,129,226,0.38)] transition-all duration-200 hover:scale-105 active:scale-95 ${
          open
            ? "bg-slate-800 text-white shadow-lg rotate-90"
            : "bg-[var(--brand)] text-white hover:bg-[var(--brand-hover)]"
        }`}
      >
        {open ? <X size={24} weight="bold" /> : <Headset size={28} weight="fill" />}
      </button>
    </aside>
  );
}
