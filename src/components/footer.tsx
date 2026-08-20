"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  EnvelopeSimple,
  FacebookLogo,
  MapPin,
  Phone,
  ShieldCheck,
  TiktokLogo,
} from "@phosphor-icons/react";
import { SITE_CONTACT } from "@/lib/contact-config";
import type { SiteSettings } from "@/lib/content-types";

const productLinks = [
  { label: "Tivi", href: "/san-pham?cat=tivi" },
  { label: "Tủ lạnh", href: "/san-pham?cat=tu-lanh" },
  { label: "Máy giặt", href: "/san-pham?cat=may-giat" },
  { label: "Điều hòa", href: "/san-pham?cat=may-lanh" },
  { label: "Bếp & gia dụng", href: "/san-pham?cat=gia-dung" },
];

export function Footer({ contact = SITE_CONTACT }: { contact?: SiteSettings }) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";

  return (
    <footer className={`${isHomePage ? "block" : "hidden lg:block"} bg-[var(--brand)] text-white`}>
      <div className="shell pb-24 pt-9 sm:pb-16 sm:pt-12 md:pb-14 md:pt-14">
        <div className="grid gap-8 sm:gap-9 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Introduction */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3" aria-label="Hải Lan - Trang chủ">
              <div className="relative flex h-10 w-auto items-center justify-center">
                <Image
                  src={contact.logoUrl}
                  alt="Logo Tổng Kho Điện Máy Hải Lan"
                  width={64}
                  height={33}
                  className="h-10 w-auto object-contain drop-shadow-sm"
                />
              </div>
              <span className="flex flex-col">
                <strong
                  className="text-[20px] sm:text-[21px] font-black leading-none text-[#d81822]"
                  style={{ WebkitTextStroke: "0.45px #ffe166", textShadow: "0 1px 2px rgba(0,0,0,0.25)" }}
                >
                  HẢI LAN
                </strong>
                <span className="mt-1 text-[10.5px] sm:text-[11px] font-bold text-[var(--promo)]">
                  TỔNG KHO ĐIỆN MÁY NGHỆ AN
                </span>
              </span>
            </Link>
            <p className="mt-3.5 max-w-sm text-[13px] sm:text-[14px] leading-6 text-white/85">
              Tổng kho phân phối điện máy chính hãng giá xuất kho tại Nghệ An. Tư vấn tận tâm, giao hàng nhanh chóng và lắp đặt chuyên nghiệp tận nhà.
            </p>

            {/* Hotline banner */}
            <div className="mt-4 rounded-xl bg-white/10 p-3 backdrop-blur-xs">
              <span className="block text-[10.5px] font-bold uppercase tracking-wider text-white/75">
                Hotline bán hàng & CSKH
              </span>
              <a
                href={contact.hotlineTel}
                className="mt-0.5 inline-flex items-center gap-2 text-[18px] sm:text-[20px] font-black text-[var(--promo)] hover:text-[#ffe166]"
              >
                <Phone size={20} weight="fill" />
                {contact.hotline}
              </a>
            </div>

            {/* Social Channels */}
            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <a
                href={contact.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#0068ff] px-3 text-[12px] font-extrabold text-white transition-opacity hover:opacity-90 active:scale-95"
              >
                <span>Zalo tư vấn</span>
              </a>
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] bg-[#1877f2] text-white transition-opacity hover:opacity-90 active:scale-95"
                aria-label="Facebook Tổng Kho Điện Máy Hải Lan Nghệ An"
              >
                <FacebookLogo size={19} weight="fill" />
              </a>
              <a
                href={contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] bg-black text-white ring-1 ring-white/20 transition-opacity hover:opacity-90 active:scale-95"
                aria-label="TikTok Điện Máy Hải Lan"
              >
                <TiktokLogo size={19} weight="fill" />
              </a>
            </div>
          </div>

          {/* 2-Column Links Grid on Mobile (Sits side by side on mobile for compact height) */}
          <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:col-span-4 lg:grid-cols-2">
            <div>
              <h2 className="text-[13.5px] sm:text-[14px] font-extrabold uppercase tracking-wider text-[var(--promo)]">
                Sản phẩm
              </h2>
              <ul className="mt-3 sm:mt-4 space-y-2 text-[13px] sm:text-[13.5px] text-white/85">
                {productLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-[var(--promo)] hover:underline">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-[13.5px] sm:text-[14px] font-extrabold uppercase tracking-wider text-[var(--promo)]">
                Hỗ trợ
              </h2>
              <ul className="mt-3 sm:mt-4 space-y-2 text-[13px] sm:text-[13.5px] text-white/85">
                <li>
                  <Link href="/chon-combo" className="hover:text-[var(--promo)] hover:underline">
                    Chọn combo
                  </Link>
                </li>
                <li>
                  <Link href="/tin-tuc" className="hover:text-[var(--promo)] hover:underline">
                    Tư vấn chọn mua
                  </Link>
                </li>
                <li>
                  <Link href="/chinh-sach/bao-hanh" className="hover:text-[var(--promo)] hover:underline">
                    Bảo hành
                  </Link>
                </li>
                <li>
                  <Link href="/chinh-sach/giao-hang" className="hover:text-[var(--promo)] hover:underline">
                    Giao hàng & lắp đặt
                  </Link>
                </li>
                <li>
                  <Link href="/lien-he" className="hover:text-[var(--promo)] hover:underline">
                    Liên hệ báo giá
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Direct Address & Contact */}
          <address className="not-italic lg:col-span-4">
            <h2 className="text-[13.5px] sm:text-[14px] font-extrabold uppercase tracking-wider text-[var(--promo)]">
              Thông tin liên hệ
            </h2>
            <div className="mt-3 sm:mt-4 space-y-3.5 text-[13px] sm:text-[13.5px] leading-relaxed text-white/85">
              <a href={contact.hotlineTel} className="flex items-start gap-2.5 hover:text-[var(--promo)]">
                <Phone size={18} weight="fill" className="mt-0.5 shrink-0 text-[var(--promo)]" />
                <span>
                  <strong className="block text-white font-bold">{contact.hotline}</strong>
                  Tư vấn bán hàng & kỹ thuật lắp đặt
                </span>
              </a>
              <a href={contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2.5 hover:text-[var(--promo)]">
                <EnvelopeSimple size={18} weight="fill" className="mt-0.5 shrink-0 text-[var(--promo)]" />
                <span>
                  <strong className="block text-white font-bold">Zalo: {contact.hotline}</strong>
                  Báo giá dự toán & chiết khấu buôn
                </span>
              </a>
              <div className="flex items-start gap-2.5">
                <MapPin size={18} weight="fill" className="mt-0.5 shrink-0 text-[var(--promo)]" />
                <span>
                  <strong className="block text-white font-bold">{contact.address}</strong>
                  Giao hàng và lắp đặt tận nơi tại Nghệ An & khu vực lân cận.
                </span>
              </div>
            </div>
          </address>
        </div>

        {/* Bottom Copyright & Guarantee */}
        <div className="mt-8 flex flex-col gap-2.5 border-t border-white/20 pt-5 text-[12px] text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Tổng Kho Điện Máy Hải Lan Nghệ An.</p>
          <p className="flex items-center gap-1.5 font-semibold text-white/90">
            <ShieldCheck size={16} weight="fill" className="text-[var(--promo)]" />
            Hàng chính hãng 100% — Giá xuất kho tốt nhất.
          </p>
        </div>
      </div>
    </footer>
  );
}
