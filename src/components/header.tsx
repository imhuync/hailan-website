"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ChatCircleDots, HouseLine, List, MagnifyingGlass, Newspaper, PhoneCall, ShoppingBagOpen, SquaresFour, X } from "@phosphor-icons/react";
import { categories } from "@/lib/catalog";

import { SITE_CONTACT } from "@/lib/contact-config";
import type { SiteSettings } from "@/lib/content-types";
import { CategoryMegaMenu } from "./category-mega-menu";

const navLinks = [
  { label: "Trang chủ", href: "/" },
  { label: "Sản Phẩm", href: "/san-pham" },
  { label: "Chọn Combo", href: "/chon-combo" },
  { label: "Tin tức", href: "/tin-tuc" },
  { label: "Về Hải Lan", href: "/ve-hai-lan" },
];

export function Header({ contact = SITE_CONTACT }: { contact?: SiteSettings }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [categoryMenuOpen, setCategoryMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);
  const lastSearchTriggerRef = useRef<HTMLButtonElement>(null);
  const searchDialogRef = useRef<HTMLDivElement>(null);
  const mobileSearchInputRef = useRef<HTMLInputElement>(null);
  const megaMenuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        setCategoryMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  const handleMouseEnterMenu = () => {
    if (megaMenuTimeoutRef.current) {
      clearTimeout(megaMenuTimeoutRef.current);
      megaMenuTimeoutRef.current = null;
    }
    setCategoryMenuOpen(true);
  };

  const handleMouseLeaveMenu = () => {
    megaMenuTimeoutRef.current = setTimeout(() => {
      setCategoryMenuOpen(false);
    }, 150);
  };

  useEffect(() => {
    if (!mobileMenuOpen || !mobileMenuRef.current) return;

    const menu = mobileMenuRef.current;
    const menuButton = menuButtonRef.current;
    const focusable = Array.from(menu.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    focusable[0]?.focus();

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    menu.addEventListener("keydown", trapFocus);
    return () => {
      menu.removeEventListener("keydown", trapFocus);
      menuButton?.focus();
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen && !searchOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobileMenuOpen, searchOpen]);

  useEffect(() => {
    if (!searchOpen) return;
    const dialog = searchDialogRef.current;
    const searchButton = lastSearchTriggerRef.current;
    const focusTimer = setTimeout(() => {
      mobileSearchInputRef.current?.focus();
    }, 60);
    if (!dialog) return () => {
      clearTimeout(focusTimer);
      searchButton?.focus();
    };

    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    dialog.addEventListener("keydown", trapFocus);
    return () => {
      dialog.removeEventListener("keydown", trapFocus);
      searchButton?.focus();
    };
  }, [searchOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href === "/ve-hai-lan") return pathname === "/ve-hai-lan" || pathname === "/gioi-thieu";
    if (href === "/chon-combo") return pathname === "/chon-combo" || pathname.startsWith("/combo");
    return pathname === href || pathname.startsWith(`${href}/`);
  };
  const isProductDetail = pathname.startsWith("/san-pham/");

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;
    router.push(`/san-pham?q=${encodeURIComponent(query)}`);
    setSearchOpen(false);
  };

  const openMobileSearch = (trigger: HTMLButtonElement) => {
    lastSearchTriggerRef.current = trigger;
    setMobileMenuOpen(false);
    setSearchOpen((open) => !open);
  };

  const toggleMobileMenu = () => {
    setSearchOpen(false);
    setMobileMenuOpen((open) => !open);
  };

  const searchForm = (compact = false) => (
    <form onSubmit={submitSearch} className={compact ? "flex gap-2" : "flex min-w-0 flex-1 items-center"}>
      <label className="sr-only" htmlFor={compact ? "mobile-header-search" : "header-search"}>Tìm sản phẩm</label>
      <div className={compact ? "relative min-w-0 flex-1" : "relative min-w-0 flex-1"}>
        <MagnifyingGlass size={18} weight="bold" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" />
        <input
          id={compact ? "mobile-header-search" : "header-search"}
          type="search"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          placeholder="Bạn cần tìm gì hôm nay?"
          className="h-11 w-full rounded-l-[var(--radius-sm)] border-0 bg-white py-2 pl-10 pr-3 text-[16px] text-[var(--ink)] outline-none placeholder:text-[var(--ink-muted)] lg:text-[14px]"
          ref={compact ? mobileSearchInputRef : undefined}
        />
      </div>
      <button type="submit" className="inline-flex h-11 shrink-0 items-center justify-center rounded-r-[var(--radius-sm)] bg-[var(--promo)] px-4 text-[13px] font-extrabold text-[var(--promo-ink)] transition-colors hover:bg-[var(--promo-hover)]">
        Tìm
      </button>
    </form>
  );

  return (
    <>
      <header className="sticky top-0 z-40 bg-[var(--brand)] text-white shadow-[0_2px_8px_rgba(0,48,104,0.18)]">
        <div className="hidden border-b border-white/20 bg-black/10 lg:block">
          <div className="shell flex h-7 items-center justify-between text-[11px] font-medium text-white/90">
            <span>Tổng Kho Điện Máy Hải Lan Nghệ An — Phân phối chính hãng</span>
            <div className="flex items-center gap-5">
               <a href={contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#ffe166]">Zalo tư vấn</a>
               <a href={contact.facebookUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#ffe166]">Facebook</a>
               <a href={contact.tiktokUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[#ffe166]">TikTok</a>
              <Link href="/chinh-sach/giao-hang" className="hover:text-[#ffe166]">Giao hàng & lắp đặt</Link>
              <Link href="/chinh-sach/bao-hanh" className="hover:text-[#ffe166]">Bảo hành</Link>
            </div>
          </div>
        </div>

        <div className="shell flex h-14 items-center gap-3 lg:h-16 lg:gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="Hải Lan - Trang chủ">
            <div className="relative flex h-9 w-auto items-center justify-center lg:h-10">
              <Image
                src={contact.logoUrl}
                alt="Logo Tổng Kho Điện Máy Hải Lan"
                width={56}
                height={29}
                className="h-8 w-auto object-contain drop-shadow-sm lg:h-9"
                priority
              />
            </div>
            <span className="flex flex-col leading-none">
              <strong
                className="text-[17px] font-black tracking-tight text-[#d81822] sm:text-[18px] lg:text-[20px]"
                style={{ WebkitTextStroke: "0.45px #ffe166", textShadow: "0 1px 2px rgba(0,0,0,0.2)" }}
              >
                HẢI LAN
              </strong>
              <span className="mt-0.5 block text-[9px] font-bold tracking-tight text-[#ffe166] sm:text-[10px]">
                ĐIỆN MÁY CHÍNH HÃNG
              </span>
            </span>
          </Link>

          <div className="hidden min-w-0 flex-1 lg:block">{searchForm()}</div>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <PhoneCall size={21} weight="fill" className="text-[var(--promo)]" />
            <span className="flex flex-col leading-tight">
              <span className="text-[11px] text-white/80">Tư vấn mua hàng</span>
              <a href={contact.hotlineTel} className="text-[15px] font-extrabold hover:text-[#ffe166]">{contact.hotline}</a>
            </span>
          </div>

          <div className="ml-auto flex items-center gap-2 lg:hidden">
            <button type="button" onClick={(event) => openMobileSearch(event.currentTarget)} className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] bg-white/10 text-white" aria-label={searchOpen ? "Đóng tìm kiếm" : "Mở tìm kiếm"} aria-controls="mobile-search-panel" aria-expanded={searchOpen}>
              <MagnifyingGlass size={22} weight="bold" />
            </button>
            <button type="button" onClick={toggleMobileMenu} ref={menuButtonRef} className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] bg-white/10 text-white" aria-label={mobileMenuOpen ? "Đóng menu" : "Mở menu"} aria-controls="mobile-navigation" aria-expanded={mobileMenuOpen}>
              {mobileMenuOpen ? <X size={23} weight="bold" /> : <List size={24} weight="bold" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Panel with Smooth Transition */}
        <div
          className={`fixed inset-0 top-14 z-50 transition-all duration-300 ease-in-out lg:hidden ${
            searchOpen
              ? "pointer-events-auto bg-[#082c59]/50 backdrop-blur-xs opacity-100"
              : "pointer-events-none bg-[#082c59]/0 opacity-0"
          }`}
          aria-hidden={!searchOpen}
          onMouseDown={() => setSearchOpen(false)}
        >
          <div
            id="mobile-search-panel"
            ref={searchDialogRef}
            role="dialog"
            aria-modal="true"
            aria-label="Tìm kiếm sản phẩm"
            className={`border-t border-white/15 bg-[var(--brand)] px-3 py-3 shadow-[0_16px_36px_rgba(0,38,83,0.30)] transition-all duration-300 ease-out ${
              searchOpen ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
            }`}
            onMouseDown={(e) => e.stopPropagation()}
          >
            <div className="shell flex items-center gap-2">
              <div className="min-w-0 flex-1">{searchForm(true)}</div>
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="inline-flex size-11 shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-white/25 text-white hover:bg-white/10 active:scale-95"
                aria-label="Đóng tìm kiếm"
              >
                <X size={20} weight="bold" />
              </button>
            </div>
          </div>
        </div>

        <div
          className="relative hidden border-b border-[var(--line)] bg-white text-[var(--ink)] shadow-xs lg:block"
          onMouseLeave={handleMouseLeaveMenu}
        >
          <div className="shell relative flex h-12 items-center justify-between">
            {/* Left: Danh mục Dropdown Trigger */}
              <div
                className="relative flex h-full items-center"
                onMouseEnter={handleMouseEnterMenu}
                onFocus={handleMouseEnterMenu}
              >
              <button
                type="button"
                className={`inline-flex h-10 items-center gap-1.5 rounded-[var(--radius-sm)] px-3 text-[13px] font-bold transition-all ${
                  categoryMenuOpen
                    ? "bg-[var(--brand)] text-white shadow-xs"
                    : "bg-[var(--surface-muted)] text-[var(--ink)] hover:bg-[var(--brand-soft)] hover:text-[var(--brand)]"
                }`}
                onClick={() => setCategoryMenuOpen((open) => !open)}
                onKeyDown={(event) => {
                  if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    setCategoryMenuOpen(true);
                  }
                  if (event.key === "Escape") setCategoryMenuOpen(false);
                }}
                aria-expanded={categoryMenuOpen}
                aria-haspopup="menu"
                aria-controls="category-mega-menu"
              >
                <List size={18} weight="bold" />
                <span>Danh mục</span>
              </button>
            </div>

            {/* Center: 5 Nav items Strictly Centered */}
            <nav
              className="absolute left-1/2 top-0 -translate-x-1/2 flex h-full items-center gap-7 xl:gap-9"
              aria-label="Điều hướng chính"
            >
              {navLinks.map((link) => {
                const active = isActive(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative flex h-full items-center text-[15px] transition-colors ${
                      active
                        ? "font-bold text-[var(--brand)]"
                        : "font-medium text-[#19324d] hover:text-[var(--brand)]"
                    }`}
                  >
                    {link.label}
                    {active && (
                      <span className="absolute bottom-0 left-0 right-0 h-[3px] rounded-t-full bg-[var(--brand)]" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Right: Liên hệ */}
            <div className="flex items-center gap-2">
              <Link
                href="/lien-he"
                className="inline-flex h-10 items-center rounded-[var(--radius-sm)] bg-[var(--brand-soft)] px-3 text-[13px] font-bold text-[var(--brand)] transition-colors hover:bg-[var(--brand)] hover:text-white"
              >
                Liên hệ
              </Link>
            </div>
          </div>

          {/* Mega Menu Dropdown */}
          {categoryMenuOpen && (
            <div
              onMouseEnter={handleMouseEnterMenu}
              onMouseLeave={handleMouseLeaveMenu}
            >
              <CategoryMegaMenu onClose={() => setCategoryMenuOpen(false)} />
            </div>
          )}
        </div>
      </header>

      {/* Mobile Drawer Navigation with Smooth Transition */}
      <div
        className={`fixed inset-x-0 bottom-0 top-14 z-50 transition-all duration-300 ease-in-out lg:hidden ${
          mobileMenuOpen
            ? "pointer-events-auto bg-[#072c5b]/50 backdrop-blur-xs opacity-100"
            : "pointer-events-none bg-[#072c5b]/0 opacity-0"
        }`}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) setMobileMenuOpen(false);
        }}
        aria-hidden={!mobileMenuOpen}
      >
        <div
          id="mobile-navigation"
          ref={mobileMenuRef}
          role="dialog"
          aria-modal="true"
          aria-labelledby="mobile-navigation-title"
          className={`max-h-[calc(100dvh-56px)] overscroll-contain overflow-y-auto bg-white px-4 py-4 shadow-[0_16px_36px_rgba(0,38,83,0.25)] transition-transform duration-300 ease-out ${
            mobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
        >
          <nav className="shell">
            <div className="mb-3 flex items-center justify-between border-b border-[var(--line)] pb-3">
              <span id="mobile-navigation-title" className="text-[14px] font-extrabold text-[var(--ink)]">
                Menu Hải Lan
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--ink)] hover:bg-slate-100"
                aria-label="Đóng menu"
              >
                <X size={20} weight="bold" />
              </button>
            </div>

            {/* Social Channels on mobile */}
            <div className="grid grid-cols-3 gap-2 border-b border-[var(--line)] pb-3">
              <a
                href={contact.zaloUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-10 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] bg-[#0068ff]/10 py-2 text-[12px] font-bold text-[#0068ff]"
              >
                Zalo
              </a>
              <a
                href={contact.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-10 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] bg-[#1877f2]/10 py-2 text-[12px] font-bold text-[#1877f2]"
              >
                Facebook
              </a>
              <a
                href={contact.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-10 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] bg-black/10 py-2 text-[12px] font-bold text-black"
              >
                TikTok
              </a>
            </div>

            <div className="border-b border-[var(--line)] pb-3">
              <span className="text-[11.5px] font-bold text-[var(--ink-muted)]">ĐIỀU HƯỚNG</span>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`flex min-h-11 items-center border-b border-[var(--line)] text-[15px] font-bold transition-colors ${
                    isActive(link.href) ? "text-[var(--brand)]" : "text-[var(--ink)] hover:text-[var(--brand)]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="/lien-he"
                onClick={() => setMobileMenuOpen(false)}
                className={`flex min-h-11 items-center border-b border-[var(--line)] text-[15px] font-bold transition-colors ${
                  isActive("/lien-he") ? "text-[var(--brand)]" : "text-[var(--ink)] hover:text-[var(--brand)]"
                }`}
              >
                Liên hệ
              </Link>
            </div>

            <div className="pt-3.5">
              <span className="text-[11.5px] font-bold text-[var(--ink-muted)]">DANH MỤC SẢN PHẨM</span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {categories.map((category) => (
                  <Link
                    key={category.slug}
                    href={`/san-pham?cat=${category.slug}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-[var(--radius-sm)] bg-[var(--surface-muted)] px-3 py-2.5 text-[12.5px] font-bold text-[var(--ink)] transition-colors hover:bg-[var(--brand-soft)] hover:text-[var(--brand)]"
                  >
                    {category.shortName}
                  </Link>
                ))}
              </div>
            </div>

            <a
              href={contact.hotlineTel}
              className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] text-[14.5px] font-extrabold text-white shadow-sm transition-opacity hover:opacity-90 active:scale-98"
            >
              <PhoneCall size={18} weight="fill" />
              Gọi {contact.hotline}
            </a>
          </nav>
        </div>
      </div>

      {!mobileMenuOpen && !isProductDetail && (
        <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--line)] bg-white/95 backdrop-blur-md pb-[calc(env(safe-area-inset-bottom)+4px)] pt-1.5 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] lg:hidden" aria-label="Điều hướng nhanh">
          <div className="grid grid-cols-5 items-center text-center">
            <Link
              href="/"
              aria-current={pathname === "/" ? "page" : undefined}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
                pathname === "/" ? "text-[var(--brand)]" : "text-[var(--ink-muted)]"
              }`}
            >
              <HouseLine size={21} weight={pathname === "/" ? "fill" : "bold"} />
              <span>Trang chủ</span>
            </Link>

            <Link
              href="/san-pham"
              aria-current={pathname.startsWith("/san-pham") ? "page" : undefined}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
                pathname.startsWith("/san-pham") ? "text-[var(--brand)]" : "text-[var(--ink-muted)]"
              }`}
            >
              <SquaresFour size={21} weight={pathname.startsWith("/san-pham") ? "fill" : "bold"} />
              <span>Sản phẩm</span>
            </Link>

            <Link
              href="/chon-combo"
              aria-current={pathname.startsWith("/chon-combo") ? "page" : undefined}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
                pathname.startsWith("/chon-combo") ? "text-[var(--brand)]" : "text-[var(--ink-muted)]"
              }`}
            >
              <ShoppingBagOpen size={21} weight={pathname.startsWith("/chon-combo") ? "fill" : "bold"} />
              <span>Combo</span>
            </Link>

            <Link
              href="/tin-tuc"
              aria-current={pathname.startsWith("/tin-tuc") ? "page" : undefined}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
                pathname.startsWith("/tin-tuc") ? "text-[var(--brand)]" : "text-[var(--ink-muted)]"
              }`}
            >
              <Newspaper size={21} weight={pathname.startsWith("/tin-tuc") ? "fill" : "bold"} />
              <span>Tin tức</span>
            </Link>

            <Link
              href="/lien-he"
              aria-current={pathname.startsWith("/lien-he") ? "page" : undefined}
              className={`flex min-h-12 flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-colors ${
                pathname.startsWith("/lien-he") ? "text-[var(--brand)]" : "text-[var(--ink-muted)]"
              }`}
            >
              <ChatCircleDots size={21} weight={pathname.startsWith("/lien-he") ? "fill" : "bold"} />
              <span>Liên hệ</span>
            </Link>
          </div>
        </nav>
      )}
    </>
  );
}
