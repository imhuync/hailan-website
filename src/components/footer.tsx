import Image from "next/image";
import Link from "next/link";
import {
  EnvelopeSimple,
  FacebookLogo,
  MapPin,
  Phone,
  ShieldCheck,
  TiktokLogo,
} from "@phosphor-icons/react/dist/ssr";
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
  return (
    <footer className="bg-[var(--brand)] text-white">
      <div className="shell py-11 md:py-14">
        <div className="grid gap-9 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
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
                  className="text-[21px] font-black leading-none text-[#d81822]"
                  style={{ WebkitTextStroke: "0.45px #ffe166", textShadow: "0 1px 2px rgba(0,0,0,0.25)" }}
                >
                  HẢI LAN
                </strong>
                <span className="mt-1 text-[11px] font-bold text-[var(--promo)]">TỔNG KHO ĐIỆN MÁY NGHỆ AN</span>
              </span>
            </Link>
            <p className="mt-5 max-w-sm text-[14px] leading-6 text-white/80">
              Tổng kho phân phối điện máy chính hãng giá xuất kho tại Nghệ An. Tư vấn tận tâm, giao hàng nhanh chóng và lắp đặt chuyên nghiệp tận nhà.
            </p>
            <div className="mt-5">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-white/75">Hotline bán hàng & CSKH</span>
              <a
                href={contact.hotlineTel}
                className="mt-1 inline-flex items-center gap-2 text-[20px] font-black text-[var(--promo)] hover:text-[#ffe166]"
              >
                <Phone size={22} weight="fill" />
                {contact.hotline}
              </a>
            </div>

            {/* Social Channels */}
            <div className="mt-5 flex items-center gap-3">
              <a
                href={contact.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                 className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#0068ff] px-3 text-[12px] font-extrabold text-white transition-opacity hover:opacity-90"
              >
                Zalo: {contact.hotline}
              </a>
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                 className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] bg-[#1877f2] text-white transition-opacity hover:opacity-90"
                aria-label="Facebook Tổng Kho Điện Máy Hải Lan Nghệ An"
              >
                <FacebookLogo size={20} weight="fill" />
              </a>
              <a
                href={contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                 className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] bg-black text-white transition-opacity hover:opacity-90"
                aria-label="TikTok Điện Máy Hải Lan"
              >
                <TiktokLogo size={20} weight="fill" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[14px] font-extrabold text-[var(--promo)]">Sản phẩm</h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/85">
              {productLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="hover:text-[var(--promo)]">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-[14px] font-extrabold text-[var(--promo)]">Hỗ trợ</h2>
            <ul className="mt-4 space-y-2.5 text-[14px] text-white/85">
              <li>
                <Link href="/chon-combo" className="hover:text-[var(--promo)]">
                  Chọn combo
                </Link>
              </li>
              <li>
                <Link href="/tin-tuc" className="hover:text-[var(--promo)]">
                  Tư vấn chọn mua
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach/bao-hanh" className="hover:text-[var(--promo)]">
                  Chính sách bảo hành
                </Link>
              </li>
              <li>
                <Link href="/chinh-sach/giao-hang" className="hover:text-[var(--promo)]">
                  Giao hàng & lắp đặt
                </Link>
              </li>
              <li>
                <Link href="/lien-he" className="hover:text-[var(--promo)]">
                  Liên hệ báo giá
                </Link>
              </li>
            </ul>
          </div>

          <address className="not-italic lg:col-span-4">
            <h2 className="text-[14px] font-extrabold text-[var(--promo)]">Liên hệ trực tiếp</h2>
            <div className="mt-4 space-y-4 text-[14px] leading-6 text-white/85">
              <a href={contact.hotlineTel} className="flex items-start gap-3 hover:text-[var(--promo)]">
                <Phone size={20} weight="fill" className="mt-0.5 shrink-0 text-[var(--promo)]" />
                <span>
                  <strong className="block text-white">{contact.hotline}</strong>
                  Tư vấn bán hàng & khảo sát công trình
                </span>
              </a>
              <a href={contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 hover:text-[var(--promo)]">
                <EnvelopeSimple size={20} weight="fill" className="mt-0.5 shrink-0 text-[var(--promo)]" />
                <span>
                  <strong className="block text-white">Zalo: {contact.hotline}</strong>
                  Nhận báo giá dự toán tức thì
                </span>
              </a>
              <div className="flex items-start gap-3">
                <MapPin size={20} weight="fill" className="mt-0.5 shrink-0 text-[var(--promo)]" />
                <span>
                  <strong className="block text-white">{contact.address}</strong>
                  Giao hàng và lắp đặt tận nơi tại Nghệ An & khu vực lân cận.
                </span>
              </div>
            </div>
          </address>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/20 pt-6 text-[13px] text-white/70 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Tổng Kho Điện Máy Hải Lan Nghệ An. Tất cả quyền được bảo lưu.</p>
          <p className="flex items-center gap-2">
            <ShieldCheck size={18} weight="fill" className="text-[var(--promo)]" />
            Hàng chính hãng 100% — Giá xuất kho tốt nhất.
          </p>
        </div>
      </div>
    </footer>
  );
}
