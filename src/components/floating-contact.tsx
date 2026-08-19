"use client";

import { useState } from "react";
import { ChatCircleDots, FacebookLogo, PhoneCall, TiktokLogo, X } from "@phosphor-icons/react";
import { usePathname } from "next/navigation";
import { SITE_CONTACT } from "@/lib/contact-config";
import type { SiteSettings } from "@/lib/content-types";

export function FloatingContact({ contact = SITE_CONTACT }: { contact?: SiteSettings }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  if (pathname.startsWith("/san-pham/")) return null;

  return (
    <aside aria-label="Kênh liên hệ nhanh" className="fixed bottom-[calc(env(safe-area-inset-bottom)+84px)] right-3 z-20 flex flex-col items-end gap-3 lg:bottom-6 lg:right-6">
      {/* Expanded Quick Options */}
      {open && (
        <div id="floating-contact-options" className="flex flex-col items-end gap-2.5">
          {/* TikTok */}
          <a
            href={contact.tiktokUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 rounded-full bg-black/90 py-1.5 pl-3.5 pr-2 text-white shadow-lg transition-transform hover:scale-105"
            aria-label="Xem kênh TikTok Hải Lan"
          >
            <span className="text-[12px] font-bold">TikTok @dienmayhailan</span>
            <div className="flex size-9 items-center justify-center rounded-full bg-black text-white">
              <TiktokLogo size={20} weight="fill" />
            </div>
          </a>

          {/* Facebook Fanpage */}
          <a
            href={contact.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2.5 rounded-full bg-[#1877F2] py-1.5 pl-3.5 pr-2 text-white shadow-lg transition-transform hover:scale-105"
            aria-label="Nhắn tin Facebook Hải Lan"
          >
            <span className="text-[12px] font-bold">Fanpage Hải Lan Nghệ An</span>
            <div className="flex size-9 items-center justify-center rounded-full bg-white text-[#1877F2]">
              <FacebookLogo size={22} weight="fill" />
            </div>
          </a>

        </div>
      )}

      {/* Main Floating Trigger Buttons */}
      <div className="flex items-center gap-2">
        {/* Quick Zalo button always direct */}
        <a
          href={contact.zaloUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex size-12 items-center justify-center rounded-full bg-white text-[#0068ff] shadow-[0_4px_16px_rgba(0,104,255,0.35)] transition-transform hover:scale-105"
          aria-label="Chat Zalo ngay"
        >
          <span className="absolute -right-0.5 -top-0.5 size-3 rounded-full border-2 border-white bg-[#0068ff]" aria-hidden="true">
          </span>
          <ChatCircleDots size={28} weight="fill" />
        </a>

        {/* Quick Hotline direct with pulse */}
        <a
          href={contact.hotlineTel}
          className="group relative flex size-12 items-center justify-center rounded-full bg-[var(--price)] text-white shadow-[0_4px_16px_rgba(197,22,41,0.28)] transition-transform hover:scale-105"
          aria-label="Gọi hotline Hải Lan"
        >
          <PhoneCall size={24} weight="fill" />
        </a>

        {/* Expand / Collapse all channels toggle */}
        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`flex size-10 items-center justify-center rounded-full border border-[var(--line)] bg-white text-[var(--ink)] shadow-md transition-transform hover:scale-105 ${
            open ? "rotate-90 bg-[var(--surface-muted)]" : ""
          }`}
          aria-label={open ? "Đóng danh sách liên hệ" : "Mở thêm kênh liên hệ"}
          aria-controls="floating-contact-options"
          aria-expanded={open}
        >
          {open ? <X size={18} weight="bold" /> : <span className="text-[11px] font-black">+2</span>}
        </button>
      </div>
    </aside>
  );
}
