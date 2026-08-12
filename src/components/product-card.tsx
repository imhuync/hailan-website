import Link from "next/link";
import type { Product } from "@/lib/catalog";
import { ArrowIcon } from "./icons";
import { ProductVisual } from "./product-visual";

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="product-card">
      <Link className="product-card-media" href={`/san-pham/${product.slug}`} aria-label={`Xem ${product.name}`}>
        <ProductVisual image={product.image} position={product.imagePosition} />
        <span className="product-card-action"><ArrowIcon /></span>
      </Link>
      <div className="product-card-copy">
        <div className="product-meta"><span>{product.sku}</span>{product.isBestSeller && <span className="product-badge">Bán chạy</span>}</div>
        <h3><Link href={`/san-pham/${product.slug}`}>{product.name}</Link></h3>
        <p className="product-card-description">{product.shortDescription}</p>
        <div className="product-price"><strong>{product.priceLabel}</strong><span className={`stock stock-${product.availability === "Sẵn hàng" ? "yes" : "contact"}`}>{product.availability}</span></div>
        <Link className="product-cta" href={`/san-pham/${product.slug}`}>Xem chi tiết <ArrowIcon/></Link>
      </div>
    </article>
  );
}
