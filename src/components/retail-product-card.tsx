import Link from "next/link";
import { ArrowRight } from "@phosphor-icons/react/dist/ssr";
import type { Product } from "@/lib/catalog";
import { ProductVisual } from "./product-visual";

function availabilityColor(availability: Product["availability"]) {
  if (availability === "Sẵn hàng") return "bg-[var(--success)]";
  if (availability === "Sắp về" || availability === "Đặt trước") return "bg-[var(--warning)]";
  return "bg-[var(--ink-muted)]";
}

export function RetailProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full min-w-0 flex-col overflow-hidden rounded-[var(--radius)] border border-[var(--line)] bg-white transition-[border-color,box-shadow] duration-150 hover:border-[var(--brand)] hover:shadow-[0_5px_13px_rgba(23,105,194,0.10)]">
      <Link href={`/san-pham/${product.slug}`} className="relative block aspect-square overflow-hidden bg-white" aria-label={`Xem ${product.name}`}>
        <ProductVisual image={product.image} position={product.imagePosition} alt={product.name} className="h-full w-full object-cover transition-transform duration-300 motion-reduce:transition-none group-hover:scale-[1.025]" />
        <div className="absolute left-2 top-2 flex flex-wrap gap-1">
          {product.isBestSeller && <span className="rounded-[var(--radius-sm)] bg-[var(--promo)] px-1.5 py-1 text-[10px] font-extrabold text-[var(--promo-ink)]">Bán chạy</span>}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-3 sm:p-3.5">
        <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
          <span className="truncate text-[var(--brand)]">{product.brand}</span>
          <span className="truncate text-[var(--ink-muted)]">{product.sku}</span>
        </div>
        <Link href={`/san-pham/${product.slug}`}>
          <h3 className="mt-1.5 line-clamp-2 min-h-10 text-[13px] font-bold leading-5 text-[var(--ink)] transition-colors group-hover:text-[var(--brand)] sm:text-[14px]">
            {product.name}
          </h3>
        </Link>
        {product.specsHighlights && (
          <p className="mt-1.5 line-clamp-1 text-[11px] leading-5 text-[var(--ink-muted)]">
            {product.specsHighlights.slice(0, 2).join(" · ")}
          </p>
        )}
        <div className="mt-3 border-t border-[var(--line)] pt-2.5">
          <div className="flex flex-wrap items-end gap-x-2 gap-y-1">
            <strong className="line-clamp-2 min-h-9 text-[13px] font-extrabold leading-[18px] text-[var(--price)] sm:text-[14px]">
              {product.priceLabel}
            </strong>
            {product.originalPriceLabel && (
              <span className="text-[11px] text-[var(--ink-muted)] line-through">
                {product.originalPriceLabel}
              </span>
            )}
          </div>
          <div className="mt-2 flex items-center justify-between gap-2">
            <span className="inline-flex min-w-0 items-center gap-1 truncate text-[11px] font-semibold text-[var(--ink-muted)]">
              <span className={`size-1.5 shrink-0 rounded-full ${availabilityColor(product.availability)}`} aria-hidden="true" />
              <span className="truncate">{product.availability}</span>
            </span>
            <Link
              href={`/san-pham/${product.slug}`}
              className="shrink-0 inline-flex min-h-11 items-center gap-1 px-1 text-[12px] font-extrabold text-[var(--brand)] hover:text-[var(--brand-hover)] whitespace-nowrap"
            >
              <span>Chi tiết</span>
              <ArrowRight size={14} weight="bold" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
