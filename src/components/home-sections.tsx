"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CaretDown,
  CaretRight,
  CookingPot,
  Drop,
  Fan,
  Headset,
  Heartbeat,
  HouseLine,
  PhoneCall,
  Robot,
  ShieldCheck,
  Snowflake,
  SpeakerHigh,
  SquaresFour,
  Television,
  ThermometerHot,
  TShirt,
  Truck,
  WashingMachine,
  Wind,
  X,
} from "@phosphor-icons/react";
import { categories, getPriceTiersForCategory, products, type Product } from "@/lib/catalog";
import { SITE_CONTACT } from "@/lib/contact-config";
import type { HeroSettings, SiteSettings } from "@/lib/content-types";
import {
  getRecentlyViewed,
  removeRecentlyViewed,
  clearRecentlyViewed,
  type ViewedProductItem,
} from "@/lib/recently-viewed";
import { RetailProductCard } from "./retail-product-card";

const categoryIcons = {
  "may-giat": WashingMachine,
  "may-nuoc-nong": ThermometerHot,
  tivi: Television,
  "may-loc-nuoc": Drop,
  "tu-dong-mat": Snowflake,
  quat: Fan,
  loa: SpeakerHigh,
  "may-loc-khong-khi": Wind,
  "tu-lanh": Snowflake,
  "may-lanh": Snowflake,
  "gia-dung": CookingPot,
  "may-say-quan-ao": TShirt,
  "robot-hut-bui": Robot,
  "noi-com-dien": CookingPot,
  "suc-khoe-lam-dep": Heartbeat,
};

export function HomeHeroSection({ hero }: { hero: HeroSettings }) {
  return (
    <section className="relative overflow-hidden border-b border-[var(--brand-deep)] bg-[#4581E2] text-white">
      {/* Background Image with atmospheric depth overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/banner-bg.png"
          alt="Banner background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#174e9e]/85 via-[#4581E2]/65 to-[#4581E2]/35 lg:from-[#174e9e]/80 lg:via-[#4581E2]/55 lg:to-transparent" />
      </div>

      <div className="shell relative z-10 grid items-center gap-6 overflow-hidden py-4 sm:py-6 lg:min-h-[430px] lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:py-8">
        <div className="flex items-center py-4 sm:py-6 lg:py-8">
          <div className="w-full max-w-xl">
            <span className="inline-block border-l-2 border-[var(--promo)] pl-3 text-[12px] font-bold text-white drop-shadow-xs">
              {hero.badge}
            </span>
            <h1 className="mt-3 text-[30px] font-extrabold leading-[1.2] tracking-tight sm:text-[38px] lg:text-[42px] xl:text-[44px] drop-shadow-xs">
              {hero.title.split(". ").map((part, index, arr) => (
                <span key={part} className="block last:inline">
                  {part.replace(/chính hãng/gi, "chính\u00A0hãng")}{index < arr.length - 1 ? "." : ""}
                </span>
              ))}
            </h1>
            <p className="mt-4 max-w-lg text-[15px] leading-7 text-white/95 drop-shadow-xs">
              {hero.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={hero.primaryCtaLink}
                className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--promo)] px-5 text-[14px] font-extrabold text-[var(--promo-ink)] shadow-md transition-colors hover:bg-[var(--promo-hover)]"
              >
                {hero.primaryCtaText}
                <ArrowRight size={18} weight="bold" />
              </Link>
              <Link
                href={hero.secondaryCtaLink}
                className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] border border-white/80 bg-white/10 px-5 text-[14px] font-bold text-white shadow-xs backdrop-blur-xs transition-colors hover:bg-white/25"
              >
                {hero.secondaryCtaText}
              </Link>
            </div>
          </div>
        </div>
        <div className="flex items-center justify-center p-4 sm:p-6 lg:p-8">
          <div className="relative aspect-square w-full max-w-[480px] overflow-hidden rounded-2xl border-2 border-white/35 bg-black/10 shadow-2xl backdrop-blur-xs">
            <Image
              src={hero.bannerImage}
              alt="Trụ sở & Đội xe tải Tổng kho Điện máy Hải Lan Nghệ An"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

const PARTNER_BRANDS = [
  { name: "Samsung", logo: "/images/brands/samsung.svg", width: 100, height: 26 },
  { name: "Daikin", logo: "/images/brands/daikin.svg", width: 95, height: 24 },
  { name: "Hitachi", logo: "/images/brands/hitachi.svg", width: 85, height: 24 },
  { name: "LG", logo: "/images/brands/lg.svg", width: 65, height: 26 },
  { name: "Panasonic", logo: "/images/brands/panasonic.svg", width: 100, height: 22 },
  { name: "AQUA", logo: "/images/brands/aqua.png", width: 85, height: 26 },
  { name: "Casper", logo: "/images/brands/casper.png", width: 85, height: 24 },
  { name: "Nagakawa", logo: "/images/brands/nagakawa.png", width: 95, height: 24 },
  { name: "Toshiba", logo: "/images/brands/toshiba.svg", width: 90, height: 22 },
  { name: "Sony", logo: "/images/brands/sony.svg", width: 85, height: 22 },
  { name: "Hisense", logo: "/images/brands/hisense.svg", width: 90, height: 24 },
];

export function HomeBrandsMarquee() {
  return (
    <section className="relative overflow-hidden border-b border-[var(--line)] bg-white py-3.5 sm:py-4" aria-label="Thương hiệu đối tác">
      <div className="relative flex w-full items-center overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_4%,black_96%,transparent)]">
        <div className="animate-marquee flex flex-nowrap items-center gap-5 sm:gap-8 py-1">
          {/* Set 1 */}
          {PARTNER_BRANDS.map((brand, idx) => (
            <Link
              key={`b1-${brand.name}-${idx}`}
              href={`/san-pham?search=${encodeURIComponent(brand.name)}`}
              className="group inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/60 px-5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-white hover:shadow-xs active:scale-95"
              aria-label={`Sản phẩm thương hiệu ${brand.name}`}
            >
              <Image
                src={brand.logo}
                alt={`Logo ${brand.name}`}
                width={brand.width}
                height={brand.height}
                className="h-6 sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                unoptimized={brand.logo.endsWith(".svg")}
              />
            </Link>
          ))}

          {/* Set 2 for seamless 1-row infinite loop */}
          {PARTNER_BRANDS.map((brand, idx) => (
            <Link
              key={`b2-${brand.name}-${idx}`}
              href={`/san-pham?search=${encodeURIComponent(brand.name)}`}
              className="group inline-flex shrink-0 items-center justify-center rounded-xl border border-slate-100 bg-slate-50/60 px-5 py-2 transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-white hover:shadow-xs active:scale-95"
              aria-label={`Sản phẩm thương hiệu ${brand.name}`}
            >
              <Image
                src={brand.logo}
                alt={`Logo ${brand.name}`}
                width={brand.width}
                height={brand.height}
                className="h-6 sm:h-7 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
                unoptimized={brand.logo.endsWith(".svg")}
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeRecentlyViewedSection() {
  const [items, setItems] = useState<ViewedProductItem[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setItems(getRecentlyViewed());

    const handleUpdate = () => {
      setItems(getRecentlyViewed());
    };

    window.addEventListener("hailan:recently_viewed_updated", handleUpdate);
    window.addEventListener("storage", handleUpdate);
    return () => {
      window.removeEventListener("hailan:recently_viewed_updated", handleUpdate);
      window.removeEventListener("storage", handleUpdate);
    };
  }, []);

  if (!mounted || items.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-[var(--line)] bg-slate-50/75 py-4 sm:py-5" aria-label="Sản phẩm đã xem">
      <div className="shell">
        <div className="mb-3 flex items-center justify-between gap-4">
          <h2 className="flex items-center gap-2 text-[17px] font-extrabold text-[var(--ink)] sm:text-[19px] whitespace-nowrap">
            <span>Sản phẩm đã xem</span>
          </h2>
          <button
            type="button"
            onClick={() => clearRecentlyViewed()}
            className="shrink-0 whitespace-nowrap text-[12.5px] font-semibold text-slate-500 hover:text-[var(--brand)] hover:underline"
          >
            Xóa lịch sử
          </button>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-1.5 pt-0.5 no-scrollbar snap-x">
          {items.map((item) => (
            <div
              key={item.slug}
              className="group relative flex min-w-[240px] max-w-[280px] shrink-0 items-center gap-3 rounded-xl border border-slate-200/90 bg-white p-2.5 pr-8 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-xs snap-start"
            >
              <Link href={`/san-pham/${item.slug}`} className="flex min-w-0 flex-1 items-center gap-3">
                <div className="relative size-12 sm:size-14 shrink-0 overflow-hidden rounded-lg border border-slate-100 bg-slate-50">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-bold text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                    {item.name}
                  </p>
                  <p className="mt-0.5 text-[13px] font-black text-red-600 sm:text-[13.5px] whitespace-nowrap">
                    {item.priceLabel}
                  </p>
                </div>
              </Link>

              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  removeRecentlyViewed(item.slug);
                }}
                className="absolute right-2 top-2 flex size-4.5 items-center justify-center rounded-full bg-slate-400 text-white transition-all hover:bg-slate-700 active:scale-90"
                title="Xóa sản phẩm này"
                aria-label={`Xóa ${item.name} khỏi danh sách đã xem`}
              >
                <X size={11} weight="bold" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function HomeCategoriesSection() {
  return (
    <section className="border-b border-[var(--line)] bg-white py-5 md:py-8" aria-labelledby="category-heading">
      <div className="shell">
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="min-w-0 flex-1">
            <h2 id="category-heading" className="text-[18px] font-extrabold text-[var(--ink)] sm:text-[22px]">
              Mua theo danh mục
            </h2>
            <p className="mt-0.5 truncate text-[12.5px] text-[var(--ink-muted)] sm:text-[13px]">
              Khám phá các dòng thiết bị điện máy chính hãng tại Hải Lan
            </p>
          </div>
          <Link
            href="/danh-muc"
            className="shrink-0 inline-flex items-center gap-1 text-[13px] font-bold text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)] whitespace-nowrap"
          >
            <span>Xem tất cả</span>
            <ArrowRight size={15} weight="bold" />
          </Link>
        </div>

        {/* Horizontal Swipeable Container on Mobile, Grid on Tablet/Desktop */}
        <div className="grid grid-rows-2 grid-flow-col auto-cols-[98px] gap-2.5 overflow-x-auto pb-3 pt-1 -mx-4 px-4 snap-x snap-mandatory scrollbar-none sm:grid-rows-none sm:grid-flow-row sm:auto-cols-auto sm:overflow-visible sm:mx-0 sm:px-0 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 sm:gap-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug as keyof typeof categoryIcons] ?? SquaresFour;
            return (
              <Link
                key={category.slug}
                href={`/san-pham?cat=${category.slug}`}
                className="group flex min-h-[108px] sm:min-h-[132px] snap-start flex-col items-center justify-center rounded-[var(--radius)] border border-[var(--line)] bg-white p-2.5 sm:p-3 text-center transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_4px_14px_rgba(69,129,226,0.12)]"
              >
                <div className="mb-1.5 sm:mb-2 flex size-10 sm:size-12 items-center justify-center rounded-[var(--radius)] bg-[var(--surface-muted)] text-[var(--brand)] transition-all duration-200 group-hover:scale-105 group-hover:bg-[var(--brand-soft)]">
                  <Icon size={22} weight="fill" className="sm:size-6" />
                </div>
                <strong className="line-clamp-2 text-[11.5px] sm:text-[13px] font-bold leading-tight text-[var(--ink)] transition-colors group-hover:text-[var(--brand)]">
                  {category.shortName}
                </strong>
              </Link>
            );
          })}

          {/* "Tất cả danh mục" Final Tile */}
          <Link
            href="/danh-muc"
            className="group flex min-h-[108px] sm:min-h-[132px] snap-start flex-col items-center justify-center rounded-[var(--radius)] border-2 border-dashed border-[var(--brand)] bg-[var(--brand-soft)]/50 p-2.5 sm:p-3 text-center transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:bg-[var(--brand-soft)]"
          >
            <div className="mb-1.5 sm:mb-2 flex size-10 sm:size-12 items-center justify-center rounded-[var(--radius)] bg-[var(--brand)] text-white transition-all duration-200 group-hover:scale-105">
              <SquaresFour size={22} weight="fill" className="sm:size-6" />
            </div>
            <strong className="line-clamp-2 text-[11.5px] sm:text-[13px] font-extrabold leading-tight text-[var(--brand)]">
              Tất cả danh mục
            </strong>
          </Link>
        </div>
      </div>
    </section>
  );
}

export function HomeSegmentSection() {
  const [activeCategory, setActiveCategory] = useState<string>(categories[0]?.slug ?? "");
  const activeCategoryData = categories.find((category) => category.slug === activeCategory) ?? categories[0];
  const activePriceTiers = getPriceTiersForCategory(activeCategory);
  const activeCategoryName = activeCategoryData?.shortName ?? "sản phẩm";

  return (
    <section className="bg-[var(--page)] py-8 md:py-11" aria-labelledby="budget-heading">
      <div className="shell">
        <div className="border-b border-[var(--line)] pb-4">
          <h2 id="budget-heading" className="text-[21px] font-extrabold text-[var(--ink)]">Tìm sản phẩm theo mức giá</h2>
          <p className="mt-1 text-[13px] text-[var(--ink-muted)]">Chọn nhóm hàng, sau đó xem khoảng ngân sách phù hợp.</p>
        </div>

        <div className="-mx-3 mt-4 flex snap-x gap-2 overflow-x-auto px-3 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 lg:grid-cols-5" role="group" aria-label="Chọn nhóm sản phẩm">
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug as keyof typeof categoryIcons] ?? SquaresFour;
            const active = activeCategory === category.slug;
            return (
              <button
                key={category.slug}
                type="button"
                aria-pressed={active}
                aria-controls="budget-price-options"
                onClick={() => setActiveCategory(category.slug)}
                className={`inline-flex min-h-11 min-w-[132px] shrink-0 snap-start items-center justify-center gap-2 rounded-[var(--radius-sm)] border px-3 text-[13px] font-extrabold transition-colors md:min-w-0 ${active ? "border-[var(--brand)] bg-[var(--brand)] text-white" : "border-[var(--line-strong)] bg-white text-[var(--ink-muted)] hover:border-[var(--brand)] hover:text-[var(--brand)]"}`}
              >
                <Icon size={19} weight={active ? "fill" : "bold"} />
                <span className="whitespace-nowrap">{category.shortName}</span>
              </button>
            );
          })}
        </div>

        <div id="budget-price-options" className="mt-5" aria-live="polite">
          <div className="mb-3 flex items-center justify-between gap-4">
            <p className="truncate text-[14px] font-bold text-[var(--ink)]">Mức giá cho {activeCategoryName}</p>
            {activeCategoryData && <span className="shrink-0 whitespace-nowrap text-[12px] text-[var(--ink-muted)]">{activeCategoryData.count} sản phẩm</span>}
          </div>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {activePriceTiers.map((tier) => (
              <Link key={tier.id} href={`/san-pham?cat=${activeCategory}&tier=${tier.id}`} className="group rounded-[var(--radius)] border border-[var(--line)] bg-white p-4 transition-[border-color,box-shadow] hover:border-[var(--brand)] hover:shadow-[0_5px_12px_rgba(23,105,194,0.12)]">
                <strong className="block truncate text-[15px] text-[var(--ink)]">{tier.name}</strong>
                <span className="mt-1 block truncate text-[15px] font-extrabold text-[var(--price)]">{tier.range}</span>
                <span className="mt-3 inline-flex items-center gap-1 whitespace-nowrap text-[12px] font-bold text-[var(--brand)]">
                  <span>Xem {activeCategoryName.toLowerCase()}</span>
                  <CaretRight size={15} weight="bold" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomeBestSellersSection({ catalogProducts = products }: { catalogProducts?: Product[] }) {
  const [visibleCount, setVisibleCount] = useState(4);
  const allProducts = catalogProducts.length > 0 ? catalogProducts : products;
  const visibleProducts = allProducts.slice(0, visibleCount);

  const handleLoadMore = () => {
    setVisibleCount((prev) => Math.min(prev + 4, 16));
  };

  const isAtMax = visibleCount >= 16 || visibleCount >= allProducts.length;

  return (
    <section className="bg-white py-10 md:py-14" aria-labelledby="featured-heading">
      <div className="shell">
        <div className="mb-6 flex items-end justify-between gap-4 border-b border-[var(--line)] pb-4">
          <div className="min-w-0 flex-1">
            <h2 id="featured-heading" className="text-[22px] font-extrabold text-[var(--ink)] sm:text-[24px]">
              Sản phẩm nổi bật
            </h2>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              Các model đang được khách hàng quan tâm.
            </p>
          </div>
          <Link
            href="/san-pham?sort=popular"
            className="shrink-0 inline-flex items-center gap-1 text-[13px] font-bold text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)] whitespace-nowrap"
          >
            <span>Xem tất cả</span>
            <ArrowRight size={16} weight="bold" />
          </Link>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {visibleProducts.map((product) => (
            <RetailProductCard key={product.id} product={product} />
          ))}
        </div>

        {/* Load more or View all action button */}
        <div className="mt-8 flex justify-center">
          {!isAtMax ? (
            <button
              type="button"
              onClick={handleLoadMore}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--brand)] bg-white px-8 text-[14px] font-extrabold text-[var(--brand)] transition-all hover:bg-[var(--brand)] hover:text-white active:translate-y-px"
            >
              <span>Xem thêm sản phẩm</span>
              <CaretDown size={17} weight="bold" />
            </button>
          ) : (
            <Link
              href="/san-pham?sort=popular"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-8 text-[14px] font-extrabold text-white shadow-xs transition-all hover:bg-[var(--brand-hover)] active:translate-y-px"
            >
              <span>Xem tất cả sản phẩm ({allProducts.length})</span>
              <ArrowRight size={17} weight="bold" />
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}

export function HomeTrustStrip() {
  const services = [
    { icon: ShieldCheck, title: "Hàng chính hãng", description: "Kiểm tra model và bảo hành trước khi chốt." },
    { icon: Truck, title: "Giao hàng linh hoạt", description: "Xác nhận lịch theo khu vực và sản phẩm." },
    { icon: HouseLine, title: "Hỗ trợ lắp đặt", description: "Trao đổi điều kiện thực tế tại nhà." },
    { icon: Headset, title: "Có người tư vấn", description: "Gọi hotline hoặc gửi yêu cầu trực tiếp." },
  ];

  return (
    <section className="bg-[var(--brand)] py-8 text-white border-y border-white/15" aria-label="Dịch vụ Hải Lan">
      <div className="shell grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">{services.map((service, index) => { const Icon = service.icon; return <div key={service.title} className={`flex gap-3 lg:px-5 ${index > 0 ? "lg:border-l lg:border-white/25" : ""}`}><Icon size={25} weight="fill" className="shrink-0 text-[var(--promo)]" /><div><h3 className="text-[14px] font-extrabold">{service.title}</h3><p className="mt-1 text-[12px] leading-5 text-white/85">{service.description}</p></div></div>; })}</div>
    </section>
  );
}

export function HomeTestimonialsSection({ contact = SITE_CONTACT }: { contact?: SiteSettings }) {
  const testimonials = [
    {
      quote: "Tư vấn combo thiết bị rất thực tế, báo giá rõ ràng từng món. Đội xe giao hàng và lắp đặt tận nhà nhanh chóng, chu đáo.",
      name: "Nguyễn Văn Hùng",
      location: "TP. Vinh, Nghệ An",
    },
    {
      quote: "Giá xuất kho cạnh tranh hơn nhiều so với siêu thị điện máy khác. Hàng mới 100% nguyên thùng, kích hoạt bảo hành chính hãng ngay.",
      name: "Trần Thị Mai",
      location: "Cửa Lò, Nghệ An",
    },
  ];

  return (
    <section className="bg-[var(--page)] py-12 md:py-16" aria-labelledby="service-heading">
      <div className="shell grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="relative min-h-[260px] overflow-hidden rounded-[var(--radius)] bg-[var(--brand-deep)]">
          <Image
            src="/images/hailan-installation-editorial.png"
            alt="Kỹ thuật viên giao hàng và lắp đặt thiết bị điện máy Hải Lan"
            fill
            sizes="(max-width: 1024px) 100vw, 45vw"
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-between rounded-[var(--radius)] border border-[var(--line)] bg-white p-6 sm:p-8">
          <div>
            <span className="inline-block border-l-2 border-[var(--brand)] pl-3 text-[12px] font-extrabold text-[var(--brand)]">
              Dịch vụ tận tâm
            </span>
            <h2 id="service-heading" className="mt-2 text-[22px] font-extrabold text-[var(--ink)] sm:text-[24px]">
              Đồng hành cùng khách hàng từ tư vấn đến lắp đặt
            </h2>
            <p className="mt-2 text-[14px] leading-6 text-[var(--ink-muted)]">
              Khi cần thêm thông tin về model, chính sách giá buôn, giao hàng hoặc kỹ thuật lắp đặt, đội ngũ Hải Lan luôn sẵn sàng hỗ trợ bạn.
            </p>
            <div className="mt-5 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {testimonials.map((testimonial) => (
                <blockquote key={testimonial.name} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-[14px] leading-6 text-[var(--ink)]">&ldquo;{testimonial.quote}&rdquo;</p>
                  <footer className="mt-2 text-[12px] text-[var(--ink-muted)]">
                    <cite className="not-italic font-bold text-[var(--ink)]">{testimonial.name}</cite>
                    <span> · {testimonial.location}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              href="/lien-he"
              className="inline-flex min-h-11 items-center gap-1.5 rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[14px] font-extrabold text-white hover:bg-[var(--brand-hover)]"
            >
              Gửi yêu cầu tư vấn
              <ArrowRight size={17} weight="bold" />
            </Link>
            <a
              href={contact.hotlineTel}
              className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-white px-4 text-[14px] font-extrabold text-[var(--ink)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              <PhoneCall size={18} weight="fill" className="text-[var(--price)]" />
              <span>{contact.hotline}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
