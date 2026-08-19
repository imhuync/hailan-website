"use client";

import { useState } from "react";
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
} from "@phosphor-icons/react";
import { categories, getPriceTiersForCategory, products, type Product } from "@/lib/catalog";
import { SITE_CONTACT } from "@/lib/contact-config";
import type { HeroSettings, SiteSettings } from "@/lib/content-types";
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
    <section className="border-b border-[var(--brand-deep)] bg-[var(--brand)] text-white">
      <div className="shell grid overflow-hidden lg:min-h-[420px] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="flex items-center py-8 sm:py-10 lg:py-12">
          <div className="max-w-md">
            <span className="inline-block border-l-2 border-[var(--promo)] pl-3 text-[12px] font-bold text-white/90">
              {hero.badge}
            </span>
            <h1 className="mt-3 text-[32px] font-extrabold leading-[1.12] sm:text-[40px] xl:text-[44px]">
              {hero.title}
            </h1>
            <p className="mt-4 max-w-md text-[15px] leading-7 text-white/90">
              {hero.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href={hero.primaryCtaLink}
                className="inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-sm)] bg-[var(--promo)] px-5 text-[14px] font-extrabold text-[var(--promo-ink)] shadow-sm transition-colors hover:bg-[var(--promo-hover)]"
              >
                {hero.primaryCtaText}
                <ArrowRight size={18} weight="bold" />
              </Link>
              <Link
                href={hero.secondaryCtaLink}
                className="inline-flex min-h-11 items-center rounded-[var(--radius-sm)] border border-white/75 px-5 text-[14px] font-bold text-white transition-colors hover:bg-white/20"
              >
                {hero.secondaryCtaText}
              </Link>
            </div>
          </div>
        </div>
        <div className="relative min-h-[260px] border-t border-white/15 sm:min-h-[340px] lg:min-h-0 lg:border-l lg:border-t-0">
          <Image
            src={hero.bannerImage}
            alt="Trụ sở & Đội xe tải Tổng kho Điện máy Hải Lan Nghệ An"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 54vw"
            className="object-cover object-center"
          />
        </div>
      </div>
    </section>
  );
}

export function HomeCategoriesSection() {
  return (
    <section className="border-b border-[var(--line)] bg-white py-6 md:py-8" aria-labelledby="category-heading">
      <div className="shell">
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 id="category-heading" className="text-[20px] font-extrabold text-[var(--ink)] sm:text-[22px]">
              Mua theo danh mục
            </h2>
            <p className="mt-0.5 text-[13px] text-[var(--ink-muted)]">
              Khám phá các dòng thiết bị điện máy chính hãng tại Hải Lan
            </p>
          </div>
          <Link
            href="/danh-muc"
            className="inline-flex items-center gap-1 text-[13px] font-bold text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)]"
          >
            Xem tất cả <ArrowRight size={16} weight="bold" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 sm:gap-3">
          {categories.map((category) => {
            const Icon = categoryIcons[category.slug as keyof typeof categoryIcons] ?? SquaresFour;
            return (
              <Link
                key={category.slug}
                href={`/san-pham?cat=${category.slug}`}
                className="group flex min-h-[132px] flex-col items-center justify-center rounded-[var(--radius)] border border-[var(--line)] bg-white p-3 text-center transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_4px_14px_rgba(23,105,194,0.12)]"
              >
                <div className="mb-2 flex size-12 items-center justify-center rounded-[var(--radius)] bg-[var(--surface-muted)] text-[var(--brand)] transition-all duration-200 group-hover:scale-105 group-hover:bg-[var(--brand-soft)]">
                  <Icon size={24} weight="fill" />
                </div>
                <strong className="line-clamp-2 text-[12.5px] font-bold leading-tight text-[var(--ink)] transition-colors group-hover:text-[var(--brand)] sm:text-[13px]">
                  {category.shortName}
                </strong>
              </Link>
            );
          })}

          <Link
            href="/danh-muc"
            className="group flex min-h-[132px] flex-col items-center justify-center rounded-[var(--radius)] border border-[var(--brand)]/25 bg-[var(--brand-soft)]/50 p-3 text-center transition-[border-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:border-[var(--brand)] hover:shadow-[0_4px_14px_rgba(23,105,194,0.12)]"
          >
            <div className="mb-2 flex size-12 items-center justify-center rounded-[var(--radius)] bg-[var(--brand)] text-white transition-all duration-200 group-hover:scale-105">
              <SquaresFour size={24} weight="fill" />
            </div>
            <strong className="line-clamp-2 text-[12.5px] font-extrabold leading-tight text-[var(--brand)] sm:text-[13px]">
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
          <div className="mb-3 flex items-center justify-between gap-3">
            <p className="text-[14px] font-bold text-[var(--ink)]">Mức giá cho {activeCategoryName}</p>
            {activeCategoryData && <span className="text-[12px] text-[var(--ink-muted)]">{activeCategoryData.count} sản phẩm</span>}
          </div>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {activePriceTiers.map((tier) => (
              <Link key={tier.id} href={`/san-pham?cat=${activeCategory}&tier=${tier.id}`} className="group rounded-[var(--radius)] border border-[var(--line)] bg-white p-4 transition-[border-color,box-shadow] hover:border-[var(--brand)] hover:shadow-[0_5px_12px_rgba(23,105,194,0.12)]">
                <strong className="block text-[15px] text-[var(--ink)]">{tier.name}</strong>
                <span className="mt-1 block text-[15px] font-extrabold text-[var(--price)]">{tier.range}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-[12px] font-bold text-[var(--brand)]">Xem {activeCategoryName.toLowerCase()} <CaretRight size={15} weight="bold" /></span>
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
        <div className="mb-6 flex items-end justify-between border-b border-[var(--line)] pb-4">
          <div>
            <h2 id="featured-heading" className="text-[22px] font-extrabold text-[var(--ink)] sm:text-[24px]">
              Sản phẩm nổi bật
            </h2>
            <p className="mt-1 text-[13px] text-[var(--ink-muted)]">
              Các model đang được nhiều khách hàng quan tâm.
            </p>
          </div>
          <Link
            href="/san-pham?sort=popular"
            className="inline-flex items-center gap-1 text-[13px] font-bold text-[var(--brand)] transition-colors hover:text-[var(--brand-hover)]"
          >
            Xem tất cả <ArrowRight size={16} weight="bold" />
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
