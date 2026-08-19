"use client";

import Link from "next/link";
import { useMemo } from "react";
import { useCatalog } from "./catalog-provider";
import { ProductCard } from "./product-card";
import { ArrowIcon } from "./icons";
import type { Product } from "@/lib/catalog";

type Shelf = {
  title: string;
  href: string;
  pick: (product: Product) => boolean;
};

const shelves: Shelf[] = [
  {
    title: "Ưu đãi nổi bật",
    href: "/san-pham?sort=popular",
    pick: (product) => product.isBestSeller,
  },
  {
    title: "Máy lạnh giá tốt",
    href: "/danh-muc/may-lanh",
    pick: (product) => product.category === "may-lanh" || product.category === "quat-dieu-hoa",
  },
  {
    title: "Điện máy cho gia đình",
    href: "/san-pham",
    pick: (product) => ["tivi", "tu-lanh", "may-giat", "gia-dung", "may-loc-nuoc"].includes(product.category),
  },
];

export function HomeProductShelves() {
  const { products } = useCatalog();

  const orderedProducts = useMemo(() => [...products].sort((a, b) => {
    const bestSellerOrder = Number(b.isBestSeller) - Number(a.isBestSeller);
    if (bestSellerOrder) return bestSellerOrder;
    return (a.featuredRank ?? 999) - (b.featuredRank ?? 999);
  }), [products]);

  return (
    <div className="home-product-shelves">
      {shelves.map((shelf) => {
        const selected = orderedProducts.filter(shelf.pick).slice(0, 5);
        const visible = selected.length >= 5 ? selected : [
          ...selected,
          ...orderedProducts.filter((product) => !selected.some((item) => item.id === product.id)),
        ].slice(0, 5);

        return (
          <section className="retail-product-shelf shell" key={shelf.title}>
            <div className="retail-shelf-heading">
              <h2>{shelf.title}</h2>
              <Link href={shelf.href}>Xem tất cả <ArrowIcon /></Link>
            </div>
            <div className="retail-shelf-grid">
              {visible.map((product) => <ProductCard product={product} key={`${shelf.title}-${product.id}`} />)}
            </div>
          </section>
        );
      })}
    </div>
  );
}
