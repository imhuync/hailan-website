"use client";
import Link from "next/link";
import { useCatalog } from "./catalog-provider";
import { ProductVisual } from "./product-visual";
import { CheckIcon, DownloadIcon } from "./icons";
import { ProductCard } from "./product-card";

export function ProductDetail({ slug }: { slug: string }) {
  const { products, ready } = useCatalog(); const product = products.find((p) => p.slug === slug);
  if (!product && !ready) return <div className="detail-loading shell">Đang tải sản phẩm…</div>;
  if (!product) return <div className="empty-state page-empty"><h1>Sản phẩm không tồn tại</h1><p>Sản phẩm có thể đã được ẩn hoặc thay đổi đường dẫn.</p><Link className="button button-dark" href="/san-pham">Về catalog</Link></div>;
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0,3);
  const schema = { "@context": "https://schema.org", "@type": "Product", name: product.name, sku: product.sku, description: product.shortDescription, image: product.image || undefined };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <div className="product-detail shell">
      <nav className="breadcrumb"><Link href="/">Trang chủ</Link><span>/</span><Link href="/san-pham">Sản phẩm</Link><span>/</span><span>{product.name}</span></nav>
      <div className="detail-grid">
        <div className="detail-gallery"><ProductVisual image={product.image} position={product.imagePosition} /></div>
        <div className="detail-summary">
          <div className="detail-meta"><span className="eyebrow">{product.categoryLabel}</span><span className="sku">{product.sku}</span></div>
          <h1>{product.name}</h1>
          <p className="detail-lead">{product.shortDescription}</p>
          <div className="detail-price"><strong>{product.priceLabel}</strong><span className="stock stock-yes">{product.availability}</span></div>
          <Link className="button button-dark button-wide" href={`/lien-he?product=${product.sku}`}>Gửi yêu cầu</Link>
          <a className="consult-link" href="tel:02873000000">Tư vấn mua hàng: 028 7300 0000</a>
          <ul className="assurance-list"><li><CheckIcon />Hàng chính hãng</li><li><CheckIcon />Kiểm tra khi nhận hàng</li><li><CheckIcon />Hỗ trợ giao hàng và lắp đặt</li></ul>
        </div>
      </div>
      <section className="spec-section">
        <div className="spec-intro"><h2>Thông số sản phẩm</h2><p>Những thông tin chính cần đối chiếu trước khi chọn mua.</p><button className="download-link" type="button" disabled><DownloadIcon />Tài liệu đang cập nhật</button></div>
        <dl>{Object.entries(product.attributes).map(([key,value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      </section>
      {related.length > 0 && <section className="related"><div className="section-heading section-heading-stacked"><h2>Sản phẩm liên quan</h2></div><div className="product-grid product-grid-3">{related.map((item) => <ProductCard product={item} key={item.id} />)}</div></section>}
    </div>
  </>;
}
