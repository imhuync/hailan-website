"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowClockwise, ChatCircleDots, CheckCircle, HouseLine, PhoneCall, ShieldCheck, Truck } from "@phosphor-icons/react";
import { products as seedProducts, type Product } from "@/lib/catalog";
import { SITE_CONTACT } from "@/lib/contact-config";
import type { SiteSettings } from "@/lib/content-types";
import { saveRecentlyViewed } from "@/lib/recently-viewed";
import { RetailProductCard } from "./retail-product-card";

function availabilityColor(availability: Product["availability"]) {
  if (availability === "Sẵn hàng") return "bg-[var(--success)]";
  if (availability === "Sắp về" || availability === "Đặt trước") return "bg-[var(--warning)]";
  return "bg-[var(--ink-muted)]";
}

export function ProductDetailView({ product, catalogProducts = seedProducts, contact = SITE_CONTACT }: { product: Product; catalogProducts?: Product[]; contact?: SiteSettings }) {
  const fallbackImage = product.image || "/images/cat_tv.jpg";
  const gallery = product.gallery?.length ? product.gallery : [fallbackImage];
  const [selection, setSelection] = useState({ productId: product.id, image: gallery[0] });
  const selectedImage = selection.productId === product.id ? selection.image : gallery[0];
  const relatedProducts = catalogProducts
    .filter((item) => item.id !== product.id && item.category === product.category)
    .slice(0, 4);

  useEffect(() => {
    if (product) {
      saveRecentlyViewed({
        id: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image,
        priceLabel: product.priceLabel,
        categoryLabel: product.categoryLabel,
      });
    }
  }, [product]);

  return (
    <div className="bg-[var(--page)] pb-28 pt-6 lg:pb-16 md:pt-10">
      <div className="shell">
        <nav className="mb-6 flex items-center gap-2 overflow-x-auto whitespace-nowrap text-[13px] text-[var(--ink-muted)]" aria-label="Breadcrumb">
          <Link href="/" className="hover:text-[var(--brand)]">Trang chủ</Link>
          <span aria-hidden="true">/</span>
          <Link href="/san-pham" className="hover:text-[var(--brand)]">Sản phẩm</Link>
          <span aria-hidden="true">/</span>
          <Link href={`/san-pham?cat=${product.category}`} className="hover:text-[var(--brand)]">{product.categoryLabel}</Link>
          <span aria-hidden="true">/</span>
          <span className="truncate font-semibold text-[var(--ink)]">{product.name}</span>
        </nav>
      </div>

      <section className="border-y border-[var(--line)] bg-[var(--surface)]" aria-labelledby="product-title">
        <div className="shell grid gap-8 py-6 sm:py-8 lg:grid-cols-12 lg:gap-12 lg:py-12">
          <div className="lg:col-span-6">
            <div className="relative aspect-square overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-[var(--surface-muted)]">
              <Image
                src={selectedImage}
                alt={product.name}
                fill
                preload
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-[var(--radius-sm)] bg-[#fbfcfe]/95 px-2.5 py-1.5 text-[12px] font-bold text-[var(--ink)]">
                <span className={`size-2 rounded-full ${availabilityColor(product.availability)}`} />
                {product.stockLocation || product.availability}
              </span>
            </div>

            {gallery.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {gallery.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setSelection({ productId: product.id, image })}
                    className={`relative size-[70px] shrink-0 overflow-hidden rounded-[var(--radius-sm)] border-2 bg-[var(--surface-muted)] ${
                      selectedImage === image ? "border-[var(--brand)]" : "border-transparent hover:border-[var(--line-strong)]"
                    }`}
                    aria-label={`Xem hình ${index + 1} của ${product.name}`}
                    aria-pressed={selectedImage === image}
                  >
                    <Image src={image} alt="" fill sizes="70px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px]">
                <span className="font-bold text-[var(--brand)]">{product.brand}</span>
                <span className="text-[var(--line-strong)]" aria-hidden="true">·</span>
                <span className="font-medium text-[var(--ink-muted)]">Mã máy: {product.sku}</span>
              </div>
              <h1 id="product-title" className="mt-3 text-2xl font-extrabold leading-8 text-[var(--ink)] sm:text-3xl sm:leading-10">
                {product.name}
              </h1>
              <p className="mt-4 max-w-2xl text-[14px] leading-7 text-[var(--ink-muted)]">{product.shortDescription}</p>

              {product.specsHighlights && (
                <ul className="mt-6 grid gap-x-5 gap-y-3 border-y border-[var(--line)] py-5 sm:grid-cols-2" aria-label="Đặc điểm nổi bật">
                  {product.specsHighlights.map((specification) => (
                    <li key={specification} className="flex items-start gap-2 text-[13px] font-semibold leading-5 text-[var(--ink)]">
                      <CheckCircle size={18} weight="fill" className="mt-0.5 shrink-0 text-[var(--brand)]" />
                      {specification}
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="mt-7 border-t border-[var(--line-strong)] pt-5">
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-2xl font-extrabold text-[var(--price)]">{product.priceLabel}</span>
                {product.originalPriceLabel && <span className="text-[14px] font-medium text-[var(--ink-muted)] line-through">{product.originalPriceLabel}</span>}
              </div>
              <div className="mt-5 hidden flex-wrap gap-2.5 lg:flex">
                <Link
                  href={`/lien-he?product=${encodeURIComponent(product.sku)}`}
                  className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--brand)] px-5 text-[15px] font-bold text-white transition-colors hover:bg-[var(--brand-hover)] active:translate-y-px"
                >
                  Yêu cầu báo giá
                </Link>
                <a
                  href={contact.zaloUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[#0068ff] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[#0055d4] active:translate-y-px"
                >
                  <ChatCircleDots size={19} weight="fill" />
                  Zalo
                </a>
                <a
                  href={contact.hotlineTel}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-[14px] font-bold text-[var(--ink)] transition-colors hover:border-[var(--brand)] hover:text-[var(--brand)] active:translate-y-px"
                >
                  <PhoneCall size={19} weight="fill" className="text-[var(--price)]" />
                  {contact.hotline}
                </a>
              </div>
            </div>

            <dl className="mt-6 grid gap-x-5 gap-y-4 border-t border-[var(--line)] pt-5 text-[13px] text-[var(--ink-muted)] sm:grid-cols-2">
              <div className="flex gap-2">
                <ShieldCheck size={19} weight="fill" className="shrink-0 text-[var(--brand)]" />
                <div><dt className="font-bold text-[var(--ink)]">Bảo hành chính hãng</dt><dd className="mt-0.5">Theo chính sách của từng sản phẩm.</dd></div>
              </div>
              <div className="flex gap-2">
                <HouseLine size={19} weight="fill" className="shrink-0 text-[var(--brand)]" />
                <div><dt className="font-bold text-[var(--ink)]">Hỗ trợ lắp đặt</dt><dd className="mt-0.5">Xác nhận điều kiện và lịch thực hiện.</dd></div>
              </div>
              <div className="flex gap-2">
                <Truck size={19} weight="fill" className="shrink-0 text-[var(--brand)]" />
                <div><dt className="font-bold text-[var(--ink)]">Giao hàng</dt><dd className="mt-0.5">Trao đổi theo khu vực và tình trạng kho.</dd></div>
              </div>
              <div className="flex gap-2">
                <ArrowClockwise size={19} weight="fill" className="shrink-0 text-[var(--brand)]" />
                <div><dt className="font-bold text-[var(--ink)]">Đổi trả</dt><dd className="mt-0.5">Áp dụng theo điều kiện nhà sản xuất.</dd></div>
              </div>
            </dl>
          </div>
        </div>
      </section>

      <section className="shell pt-14 md:pt-16" aria-labelledby="specifications-heading">
        <div className="max-w-3xl">
          <h2 id="specifications-heading" className="text-2xl font-extrabold text-[var(--ink)]">Thông số kỹ thuật</h2>
          <p className="mt-2 text-[14px] leading-6 text-[var(--ink-muted)]">Thông số được trình bày theo model để bạn đối chiếu trước khi tư vấn.</p>
        </div>
        <dl className="mt-7 grid border-y border-[var(--line)] sm:grid-cols-2">
          {Object.entries(product.attributes).map(([key, value]) => (
          <div key={key} className="border-b border-[var(--line)] px-0 py-4 sm:even:pl-8 sm:odd:border-r sm:odd:pr-8">
              <dt className="text-[12px] font-bold text-[var(--ink-muted)]">{key}</dt>
              <dd className="mt-1 text-[14px] font-semibold leading-6 text-[var(--ink)]">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      {relatedProducts.length > 0 && (
        <section className="shell pt-14 md:pt-16" aria-labelledby="related-heading">
          <div className="flex items-end justify-between gap-4">
            <div className="min-w-0 flex-1">
              <h2 id="related-heading" className="text-2xl font-extrabold text-[var(--ink)]">Sản phẩm liên quan</h2>
              <p className="mt-2 text-[14px] text-[var(--ink-muted)]">Các model cùng nhóm để bạn tiếp tục so sánh.</p>
            </div>
            <Link
              href={`/san-pham?cat=${product.category}`}
              className="shrink-0 whitespace-nowrap text-[14px] font-bold text-[var(--brand)] hover:text-[var(--brand-hover)]"
            >
              Xem cùng danh mục
            </Link>
          </div>
          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {relatedProducts.map((relatedProduct) => <RetailProductCard key={relatedProduct.id} product={relatedProduct} />)}
          </div>
        </section>
      )}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[var(--line)] bg-white px-3 pb-[calc(env(safe-area-inset-bottom)+8px)] pt-2 shadow-[0_-5px_14px_rgba(20,48,84,0.10)] lg:hidden">
        <div className="shell grid grid-cols-[auto_auto_minmax(0,1fr)] gap-2">
          <a href={contact.hotlineTel} className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] border border-[var(--price)] bg-white px-3 text-[13px] font-extrabold text-[var(--price)]">
            <PhoneCall size={18} weight="fill" />
            Gọi
          </a>
          <a href={contact.zaloUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-[var(--radius-sm)] bg-[#0068ff] px-3 text-[13px] font-extrabold text-white">
            <ChatCircleDots size={18} weight="fill" />
            Zalo
          </a>
          <Link href={`/lien-he?product=${encodeURIComponent(product.sku)}`} className="inline-flex min-h-12 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 text-[14px] font-extrabold text-white">
            Báo giá
          </Link>
        </div>
      </div>
    </div>
  );
}
