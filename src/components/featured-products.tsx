"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useCatalog } from "./catalog-provider";
import { ProductCard } from "./product-card";

const INITIAL_COUNT = 3;
const LOAD_MORE_COUNT = 3;
const MAX_COUNT = 15;

export function FeaturedProducts() {
  const { products } = useCatalog();
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const orderedProducts = useMemo(() => [...products].sort((a, b) => {
    const bestsellerOrder = Number(b.isBestSeller) - Number(a.isBestSeller);
    if (bestsellerOrder !== 0) return bestsellerOrder;

    const rankOrder = (a.featuredRank ?? Number.MAX_SAFE_INTEGER) - (b.featuredRank ?? Number.MAX_SAFE_INTEGER);
    if (rankOrder !== 0) return rankOrder;

    return a.name.localeCompare(b.name, "vi");
  }), [products]);

  const totalAvailable = Math.min(MAX_COUNT, orderedProducts.length);
  const displayedCount = Math.min(visibleCount, totalAvailable);
  const visibleProducts = orderedProducts.slice(0, displayedCount);
  const hasMore = displayedCount < totalAvailable;

  return (
    <div className="featured-products">
      <div className="featured-rail" id="featured-product-list">
        {visibleProducts.map((product) => <ProductCard product={product} key={product.id} />)}
      </div>
      <div className="featured-load-more">
        {hasMore ? (
          <button
            className="button featured-load-button"
            type="button"
            aria-controls="featured-product-list"
            onClick={() => setVisibleCount((count) => Math.min(count + LOAD_MORE_COUNT, totalAvailable))}
          >
            Xem thêm
          </button>
        ) : (
          <Link className="button featured-load-button" href="/san-pham">
            Xem tất cả
          </Link>
        )}
      </div>
    </div>
  );
}
