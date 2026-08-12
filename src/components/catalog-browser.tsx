"use client";

import { useMemo, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, normalizeVietnamese } from "@/lib/catalog";
import { useCatalog } from "./catalog-provider";
import { ProductCard } from "./product-card";
import { CloseIcon, SearchIcon } from "./icons";

const PAGE_SIZE = 8;
const safariSelectReset = { WebkitAppearance: "none", appearance: "none" } as const;

export function CatalogBrowser({ fixedCategory }: { fixedCategory?: string }) {
  const { products, ready } = useCatalog();
  const params = useSearchParams(); const router = useRouter();
  const [mobileFilters, setMobileFilters] = useState(false);
  const query = params.get("q") ?? ""; const category = fixedCategory ?? params.get("category") ?? ""; const availability = params.get("availability") ?? ""; const sort = params.get("sort") ?? "featured"; const page = Math.max(1, Number(params.get("page") ?? 1));
  const [queryDraft,setQueryDraft]=useState(query); const searchTimer=useRef<ReturnType<typeof setTimeout>|null>(null);

  const update = (key: string, value: string) => { const next = new URLSearchParams(params.toString()); if (value) next.set(key, value); else next.delete(key); if (key !== "page") next.delete("page"); router.push(`?${next.toString()}`, { scroll: false }); };
  const filtered = useMemo(() => {
    const needle = normalizeVietnamese(query);
    const result = products.filter((p) => (!needle || normalizeVietnamese(`${p.name} ${p.sku} ${p.shortDescription} ${p.categoryLabel}`).includes(needle)) && (!category || p.category === category) && (!availability || p.availability === availability));
    return result.sort((a, b) => sort === "name" ? a.name.localeCompare(b.name, "vi") : sort === "best" ? Number(b.isBestSeller) - Number(a.isBestSeller) : (a.featuredRank ?? 99) - (b.featuredRank ?? 99));
  }, [products, query, category, availability, sort]);
  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE)); const visible = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
  const active = [["q", query], ["category", category], ["availability", availability]].filter(([, value]) => value);

  const filterBody = <>
    <div className="filter-title"><strong>Lọc sản phẩm</strong><span>Thu hẹp theo nhu cầu của bạn.</span></div>
    {!fixedCategory && <label className="filter-select"><span>Nhóm thiết bị</span><select style={safariSelectReset} value={category} onChange={(event) => update("category", event.target.value)}><option value="">Tất cả sản phẩm</option>{categories.map((item) => <option value={item.slug} key={item.slug}>{item.name}</option>)}</select></label>}
    <fieldset><legend>Tình trạng</legend>{["Sẵn hàng", "Đặt trước", "Liên hệ"].map((item) => <label className="radio-row" key={item}><input type="checkbox" checked={availability === item} onChange={() => update("availability", availability === item ? "" : item)} />{item}</label>)}</fieldset>
    <button className="text-button" onClick={() => router.push(fixedCategory ? `?` : "/san-pham")}>Xóa bộ lọc</button>
  </>;

  return <div className="catalog-layout">
    <aside className="filter-sidebar">{filterBody}</aside>
    <div className="catalog-results">
      <div className="catalog-toolbar"><label className="catalog-search"><SearchIcon /><input aria-label="Tìm sản phẩm" value={queryDraft} onChange={(e) => {const value=e.target.value;setQueryDraft(value);if(searchTimer.current)clearTimeout(searchTimer.current);searchTimer.current=setTimeout(()=>update("q",value),200)}} placeholder="Tìm tên hoặc mã SKU" /></label><button className="filter-mobile-button" onClick={() => setMobileFilters(true)}>Bộ lọc</button><label className="sort-select"><span>Sắp xếp</span><select style={safariSelectReset} aria-label="Sắp xếp sản phẩm" value={sort} onChange={(e) => update("sort", e.target.value)}><option value="featured">Nổi bật</option><option value="best">Bán chạy</option><option value="name">Tên A-Z</option></select></label></div>
      <div className="result-summary"><strong>{ready ? filtered.length : "…"} sản phẩm</strong>{active.length > 0 && <div className="filter-chips">{active.map(([key, value]) => <button key={key} onClick={() => {if(key==="q")setQueryDraft("");update(key, "")}}>{key === "q" ? `“${value}”` : categories.find((c) => c.slug === value)?.name ?? value}<CloseIcon /></button>)}</div>}</div>
      {!ready ? <div className="product-grid">{Array.from({length: 8}).map((_, i) => <div className="product-skeleton" key={i} />)}</div> : visible.length ? <div className="product-grid">{visible.map((product) => <ProductCard product={product} key={product.id} />)}</div> : <div className="empty-state"><span>0</span><h2>Chưa tìm thấy sản phẩm phù hợp</h2><p>Thử rút gọn từ khóa hoặc xóa một vài bộ lọc.</p><button className="button button-dark" onClick={() => router.push("/san-pham")}>Xóa bộ lọc</button></div>}
      {totalPages > 1 && <nav className="pagination" aria-label="Phân trang">{Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => <button key={number} className={page === number ? "active" : ""} onClick={() => update("page", String(number))} aria-current={page === number ? "page" : undefined}>{number}</button>)}</nav>}
    </div>
    {mobileFilters && <div className="sheet-backdrop" role="dialog" aria-modal="true" aria-label="Bộ lọc sản phẩm" onMouseDown={(e) => { if (e.target === e.currentTarget) setMobileFilters(false); }}><div className="filter-sheet"><div className="sheet-head"><strong>Bộ lọc</strong><button className="icon-button" onClick={() => setMobileFilters(false)} aria-label="Đóng bộ lọc"><CloseIcon /></button></div>{filterBody}<button className="button button-dark" onClick={() => setMobileFilters(false)}>Xem {filtered.length} kết quả</button></div></div>}
  </div>;
}
