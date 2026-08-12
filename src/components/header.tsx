"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useCatalog } from "./catalog-provider";
import { CloseIcon, MenuIcon, SearchIcon } from "./icons";
import { normalizeVietnamese } from "@/lib/catalog";
import { ThemeToggle } from "./theme-toggle";

const links = [
  { label: "Khám phá", href: "/", activePath: "/" },
  { label: "Sản phẩm", href: "/san-pham", activePath: "/san-pham" },
  { label: "Ưu đãi", href: "/#uu-dai" },
  { label: "Tư vấn chọn máy", href: "/lien-he", activePath: "/lien-he" },
  { label: "Dịch vụ lắp đặt", href: "/chinh-sach/giao-hang", activePath: "/chinh-sach/giao-hang" },
  { label: "Về Hải Lan", href: "/gioi-thieu", activePath: "/gioi-thieu" },
];

export function Header() {
  const { products } = useCatalog();
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [currentHash, setCurrentHash] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);
  const navigationRef = useRef<HTMLElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    searchRef.current?.focus();
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setSearchOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [searchOpen]);

  useEffect(() => {
    const syncHash = () => setCurrentHash(window.location.hash);
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, [pathname]);

  const isLinkActive = (href: string, activePath?: string) => {
    if (href.includes("#")) return pathname === "/" && currentHash === new URL(href, "https://hailan.local").hash;
    if (activePath === "/") return pathname === "/" && !currentHash;
    return activePath ? pathname.startsWith(activePath) : false;
  };

  useLayoutEffect(() => {
    const navigation = navigationRef.current;
    const indicator = indicatorRef.current;
    if (!navigation || !indicator) return;

    const syncIndicator = () => {
      const activeLink = navigation.querySelector<HTMLElement>("a.is-active");
      if (!activeLink) {
        indicator.style.opacity = "0";
        return;
      }

      const inset = 12;
      indicator.style.opacity = "1";
      indicator.style.transform = `translate3d(${activeLink.offsetLeft + inset}px, 0, 0) scaleX(${Math.max(activeLink.offsetWidth - inset * 2, 1)})`;
    };

    syncIndicator();
    const resizeObserver = new ResizeObserver(syncIndicator);
    resizeObserver.observe(navigation);
    return () => resizeObserver.disconnect();
  }, [pathname, currentHash]);

  const result = query.trim() ? products.filter((item) => normalizeVietnamese(`${item.name} ${item.sku} ${item.categoryLabel}`).includes(normalizeVietnamese(query))).slice(0, 5) : [];

  return (
    <>
      <header className="site-header">
        <div className="top-promo"><span>Miễn phí tư vấn chọn thiết bị</span><span>Hàng chính hãng, đối chiếu trước khi giao</span><Link href="/chinh-sach/giao-hang">Chính sách giao hàng</Link></div>
        <div className="header-inner">
          <Link className="brand header-brand" href="/" aria-label="Hải Lan, trang chủ"><span className="brand-symbol"><Image src="/hailan-logo.png" alt="" width={56} height={37} priority /></span><span className="brand-name">HẢI LAN</span></Link>
          <nav ref={navigationRef} className="desktop-nav" aria-label="Điều hướng chính">
            {links.map(({ label, href, activePath }) => {
              const isActive = isLinkActive(href, activePath);
              return <Link className={isActive ? "is-active" : undefined} key={label} href={href} aria-current={isActive ? "page" : undefined}>{label}</Link>;
            })}
            <span ref={indicatorRef} className="nav-indicator" aria-hidden="true" />
          </nav>
          <button className="header-search" onClick={() => setSearchOpen(true)}><SearchIcon/><span>Tìm sản phẩm, mã SKU...</span></button>
          <a className="header-hotline" href="tel:02873000000"><small>Tư vấn mua hàng</small><strong>028 7300 0000</strong></a>
          <div className="header-actions">
            <ThemeToggle />
            <Link className="button button-small desktop-cta" href="/lien-he">Nhận báo giá</Link>
            <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="mobile-navigation" aria-label={menuOpen ? "Đóng menu" : "Mở menu"}>{menuOpen ? <CloseIcon /> : <MenuIcon />}</button>
          </div>
        </div>
        {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Điều hướng di động">{links.map(({ label, href, activePath }) => {
          const isActive = isLinkActive(href, activePath);
          return <Link className={isActive ? "is-active" : undefined} key={label} href={href} aria-current={isActive ? "page" : undefined} onClick={() => setMenuOpen(false)}>{label}</Link>;
        })}<Link className="button button-dark" href="/lien-he">Gửi yêu cầu</Link></nav>}
      </header>

      {searchOpen && <div className="search-overlay" role="dialog" aria-modal="true" aria-label="Tìm kiếm sản phẩm" onMouseDown={(e) => { if (e.target === e.currentTarget) setSearchOpen(false); }}>
        <div className="search-panel">
          <div className="search-field"><SearchIcon /><input ref={searchRef} value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tên sản phẩm, mã SKU…" aria-label="Từ khóa tìm kiếm"/><button className="icon-button" onClick={() => setSearchOpen(false)} aria-label="Đóng"><CloseIcon /></button></div>
          {!query && <p className="search-hint">Nhập tên, mã sản phẩm hoặc nhóm thiết bị.</p>}
          {query && result.length === 0 && <div className="empty-mini"><strong>Không tìm thấy “{query}”</strong><span>Thử mã SKU ngắn hơn hoặc duyệt toàn bộ catalog.</span></div>}
          {result.map((product) => <Link className="search-result" key={product.id} href={`/san-pham/${product.slug}`} onClick={() => setSearchOpen(false)}><span><small>{product.sku}</small>{product.name}</span><span>{product.priceLabel}</span></Link>)}
          {query && <Link className="search-all" href={`/san-pham?q=${encodeURIComponent(query)}`} onClick={() => setSearchOpen(false)}>Xem tất cả kết quả</Link>}
        </div>
      </div>}
    </>
  );
}
