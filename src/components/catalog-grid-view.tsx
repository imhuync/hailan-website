"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Check, Funnel, MagnifyingGlass, X } from "@phosphor-icons/react";
import { categories, getPriceTiersForCategory, normalizeVietnamese, priceTiers, products as seedProducts, type Product } from "@/lib/catalog";
import { RetailProductCard } from "./retail-product-card";

type CatalogGridViewProps = {
  fixedCategory?: string;
  compact?: boolean;
  catalogProducts?: Product[];
};

const availabilityOptions = ["Sẵn hàng", "Sắp về", "Đặt trước", "Liên hệ"] as const;
const sortOptions = [
  { value: "popular", label: "Nổi bật" },
  { value: "price-asc", label: "Giá thấp đến cao" },
  { value: "price-desc", label: "Giá cao đến thấp" },
  { value: "name", label: "Tên A–Z" },
] as const;

export function CatalogGridView({ fixedCategory, compact = false, catalogProducts = seedProducts }: CatalogGridViewProps) {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const parameterString = searchParams.toString();
  const selectedCategory = fixedCategory ?? searchParams.get("cat") ?? searchParams.get("category") ?? "all";
  const selectedTier = searchParams.get("tier") ?? "all";
  const selectedBrands = searchParams.get("brand")?.split(",").filter(Boolean) ?? [];
  const searchQuery = searchParams.get("q") ?? "";
  const availability = searchParams.get("availability") ?? "all";
  const requestedSort = searchParams.get("sort") ?? "popular";
  const selectedSort = sortOptions.some((option) => option.value === requestedSort) ? requestedSort : "popular";
  const displayedPriceTiers = getPriceTiersForCategory(fixedCategory ?? selectedCategory);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const mobileFilterTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileFilterDialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileFiltersOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (!mobileFiltersOpen || !mobileFilterDialogRef.current) return;

    const dialog = mobileFilterDialogRef.current;
    const filterTrigger = mobileFilterTriggerRef.current;
    const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    focusable[0]?.focus();

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab" || focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    dialog.addEventListener("keydown", trapFocus);
    return () => {
      dialog.removeEventListener("keydown", trapFocus);
      filterTrigger?.focus();
    };
  }, [mobileFiltersOpen]);

  useEffect(() => {
    if (!mobileFiltersOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previousOverflow; };
  }, [mobileFiltersOpen]);

  const updateUrl = (next: {
    category?: string;
    tier?: string;
    brands?: string[];
    query?: string;
    availability?: string;
    sort?: string;
  }) => {
    const params = new URLSearchParams(parameterString);
    const setValue = (key: string, value: string | undefined, emptyValue = "all") => {
      if (!value || value === emptyValue) params.delete(key);
      else params.set(key, value);
    };

    if (!fixedCategory && "category" in next) {
      params.delete("category");
      setValue("cat", next.category);
    }
    if ("tier" in next) setValue("tier", next.tier);
    if ("brands" in next) setValue("brand", next.brands?.join(","), "");
    if ("query" in next) setValue("q", next.query, "");
    if ("availability" in next) setValue("availability", next.availability);
    if ("sort" in next) setValue("sort", next.sort, "popular");
    params.delete("page");

    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const setCategory = (category: string) => {
    updateUrl({ category, tier: "all" });
  };

  const setTier = (tier: string) => {
    updateUrl({ tier });
  };

  const toggleBrand = (brand: string) => {
    const next = selectedBrands.includes(brand)
      ? selectedBrands.filter((item) => item !== brand)
      : [...selectedBrands, brand];
    updateUrl({ brands: next });
  };

  const setAvailabilityFilter = (value: string) => {
    updateUrl({ availability: value });
  };

  const setSort = (sort: string) => {
    updateUrl({ sort });
  };

  const submitSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = String(new FormData(event.currentTarget).get("q") ?? "").trim();
    updateUrl({ query });
  };

  const clearFilters = () => {
    updateUrl({
      category: fixedCategory ?? "all",
      tier: "all",
      brands: [],
      query: "",
      availability: "all",
      sort: "popular",
    });
  };

  const hasFilters = selectedTier !== "all" || selectedBrands.length > 0 || Boolean(searchQuery) || availability !== "all" || (!fixedCategory && selectedCategory !== "all");

  const availableBrands = Array.from(
    new Set(catalogProducts.map((product) => product.brand).filter((brand): brand is string => Boolean(brand))),
  );

  const filteredProducts = catalogProducts
    .filter((product) => {
      const category = fixedCategory ?? selectedCategory;
      if (category !== "all" && product.category !== category) return false;
      if (selectedTier !== "all" && product.tier !== selectedTier) return false;
      if (selectedBrands.length > 0 && !selectedBrands.some((brand) => brand.toLowerCase() === product.brand?.toLowerCase())) return false;
      if (availability !== "all" && product.availability !== availability) return false;
      if (searchQuery) {
        const needle = normalizeVietnamese(searchQuery);
        const haystack = normalizeVietnamese(`${product.name} ${product.brand} ${product.sku} ${product.shortDescription}`);
        if (!haystack.includes(needle)) return false;
      }
      return true;
    })
    .sort((a, b) => {
      if (selectedSort === "price-asc") return (a.price ?? Number.MAX_SAFE_INTEGER) - (b.price ?? Number.MAX_SAFE_INTEGER);
      if (selectedSort === "price-desc") return (b.price ?? -1) - (a.price ?? -1);
      if (selectedSort === "name") return a.name.localeCompare(b.name, "vi");
      return (a.featuredRank ?? Number.MAX_SAFE_INTEGER) - (b.featuredRank ?? Number.MAX_SAFE_INTEGER);
    });

  const filterControls = (
    <div className="space-y-6">
      {!fixedCategory && (
        <fieldset>
          <legend className="mb-3 text-[14px] font-bold text-[var(--ink)]">Danh mục</legend>
          <div className="space-y-1">
            <button
              type="button"
              onClick={() => setCategory("all")}
              aria-pressed={selectedCategory === "all"}
              className={`flex min-h-11 w-full items-center justify-between rounded-[var(--radius-sm)] px-2 text-left text-[13px] transition-colors ${
                selectedCategory === "all" ? "bg-[var(--brand-soft)] font-bold text-[var(--brand)]" : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <span>Tất cả danh mục</span>
              <span>{catalogProducts.length}</span>
            </button>
            {categories.map((category) => (
              <button
                key={category.slug}
                type="button"
                onClick={() => setCategory(category.slug)}
                aria-pressed={selectedCategory === category.slug}
                className={`flex min-h-11 w-full items-center justify-between rounded-[var(--radius-sm)] px-2 text-left text-[13px] transition-colors ${
                  selectedCategory === category.slug ? "bg-[var(--brand-soft)] font-bold text-[var(--brand)]" : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
                }`}
              >
                <span>{category.shortName}</span>
                <span>{catalogProducts.filter((product) => product.category === category.slug).length}</span>
              </button>
            ))}
          </div>
        </fieldset>
      )}

      <fieldset className={fixedCategory ? "" : "border-t border-[var(--line)] pt-6"}>
        <legend className="mb-3 text-[14px] font-bold text-[var(--ink)]">Mức giá</legend>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setTier("all")}
            aria-pressed={selectedTier === "all"}
            className={`flex min-h-11 w-full items-center rounded-[var(--radius-sm)] px-2 text-left text-[13px] transition-colors ${
              selectedTier === "all" ? "bg-[var(--brand-soft)] font-bold text-[var(--brand)]" : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            Tất cả mức giá
          </button>
          {(selectedCategory === "all" && !fixedCategory ? priceTiers : displayedPriceTiers).map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => setTier(tier.id)}
              aria-pressed={selectedTier === tier.id}
              className={`flex min-h-11 w-full items-center justify-between rounded-[var(--radius-sm)] px-2 text-left text-[13px] transition-colors ${
                selectedTier === tier.id ? "bg-[var(--brand-soft)] font-bold text-[var(--brand)]" : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              <span>{tier.name}</span>
              <span className="text-[11px] font-medium">{tier.range}</span>
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset className="border-t border-[var(--line)] pt-6">
        <legend className="mb-3 text-[14px] font-bold text-[var(--ink)]">Thương hiệu</legend>
        <div className="grid grid-cols-2 gap-2">
          {availableBrands.map((brand) => {
            const selected = selectedBrands.includes(brand);
            return (
              <button
                key={brand}
                type="button"
                aria-pressed={selected}
                onClick={() => toggleBrand(brand)}
                className={`flex min-h-11 items-center justify-between rounded-[var(--radius-sm)] border px-2 text-[12px] font-semibold transition-colors ${
                  selected
                    ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)] hover:border-[var(--line-strong)]"
                }`}
              >
                {brand}
                {selected && <Check size={14} weight="bold" />}
              </button>
            );
          })}
        </div>
      </fieldset>

      <fieldset className="border-t border-[var(--line)] pt-6">
        <legend className="mb-3 text-[14px] font-bold text-[var(--ink)]">Tình trạng</legend>
        <div className="space-y-1">
          <button
            type="button"
            onClick={() => setAvailabilityFilter("all")}
            aria-pressed={availability === "all"}
            className={`flex min-h-11 w-full items-center rounded-[var(--radius-sm)] px-2 text-left text-[13px] transition-colors ${
              availability === "all" ? "bg-[var(--brand-soft)] font-bold text-[var(--brand)]" : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
            }`}
          >
            Tất cả tình trạng
          </button>
          {availabilityOptions.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setAvailabilityFilter(option)}
              aria-pressed={availability === option}
              className={`flex min-h-11 w-full items-center rounded-[var(--radius-sm)] px-2 text-left text-[13px] transition-colors ${
                availability === option ? "bg-[var(--brand-soft)] font-bold text-[var(--brand)]" : "text-[var(--ink-muted)] hover:bg-[var(--surface-muted)]"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>
    </div>
  );

  return (
    <section className={compact ? "bg-[var(--page)] pb-12" : "bg-[var(--page)] py-7 md:py-9"} aria-label="Danh sách sản phẩm">
      <div className="shell">
        {!compact && (
          <div className="mb-8 md:mb-10">
            <nav className="mb-3 flex items-center gap-2 text-[13px] text-[var(--ink-muted)]" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[var(--brand)]">Trang chủ</Link>
              <span aria-hidden="true">/</span>
              <span className="font-semibold text-[var(--ink)]">Sản phẩm</span>
            </nav>
            <h1 className="text-2xl font-extrabold text-[var(--ink)] sm:text-3xl">Sản phẩm điện máy</h1>
            <p className="mt-2 max-w-2xl text-[14px] leading-6 text-[var(--ink-muted)]">
              Kiểm tra thông tin, mức giá và tình trạng hàng trước khi gửi yêu cầu tư vấn.
            </p>
          </div>
        )}

        <div className="grid gap-7 lg:grid-cols-[248px_minmax(0,1fr)] lg:gap-8">
          <aside className="hidden self-start rounded-[var(--radius-sm)] border border-[var(--line)] bg-[var(--surface)] p-5 lg:sticky lg:top-[148px] lg:block">
            <div className="mb-5 flex items-center justify-between border-b border-[var(--line)] pb-4">
              <h2 className="flex items-center gap-2 text-[15px] font-extrabold text-[var(--ink)]">
                <Funnel size={18} weight="bold" className="text-[var(--brand)]" />
                Bộ lọc
              </h2>
              {hasFilters && (
                <button type="button" onClick={clearFilters} className="text-[12px] font-bold text-[var(--brand)] hover:text-[var(--brand-hover)]">
                  Xóa lọc
                </button>
              )}
            </div>
            {filterControls}
          </aside>

          <div className="min-w-0">
            <div className="mb-5 grid gap-3 border-y border-[var(--line)] py-4 sm:grid-cols-[minmax(0,1fr)_auto_auto] sm:items-center">
              <form key={searchQuery} onSubmit={submitSearch} className="relative min-w-0">
                <label className="sr-only" htmlFor="catalog-search">Lọc theo tên hoặc mã sản phẩm</label>
                <MagnifyingGlass size={18} weight="bold" className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-muted)]" />
                <input
                  id="catalog-search"
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder="Lọc theo tên hoặc mã sản phẩm"
                  className="h-11 w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] py-2 pl-10 pr-3 text-[16px] text-[var(--ink)] outline-none transition-colors focus:border-[var(--brand)] sm:text-[14px]"
                />
              </form>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(true)}
                ref={mobileFilterTriggerRef}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-3 text-[14px] font-bold text-[var(--ink)] lg:hidden"
                aria-expanded={mobileFiltersOpen}
                aria-controls="catalog-mobile-filters"
              >
                <Funnel size={18} weight="bold" className="text-[var(--brand)]" />
                Bộ lọc
              </button>

              <label className="flex min-h-11 items-center gap-2 text-[13px] font-semibold text-[var(--ink-muted)]" htmlFor="catalog-sort">
                <span className="whitespace-nowrap">Sắp xếp</span>
                <select
                  id="catalog-sort"
                  value={selectedSort}
                  onChange={(event) => setSort(event.target.value)}
                  className="min-h-11 min-w-[148px] rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-2.5 font-extrabold text-[var(--ink)] outline-none focus:border-[var(--brand)]"
                >
                  {sortOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
                </select>
              </label>
            </div>

            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 text-[13px] text-[var(--ink-muted)]" aria-live="polite">
              <span>
                Hiển thị <strong className="text-[var(--ink)]">{filteredProducts.length}</strong> sản phẩm
              </span>
              {hasFilters && (
                <button type="button" onClick={clearFilters} className="inline-flex items-center gap-1 font-bold text-[var(--brand)] hover:text-[var(--brand-hover)]">
                  <X size={15} weight="bold" />
                  Xóa tất cả bộ lọc
                </button>
              )}
            </div>

            {filteredProducts.length === 0 ? (
              <div className="border-y border-[var(--line)] py-14 text-center">
                <Funnel size={28} weight="bold" className="mx-auto text-[var(--brand)]" />
                <h2 className="mt-4 text-xl font-extrabold text-[var(--ink)]">Không tìm thấy sản phẩm phù hợp</h2>
                <p className="mx-auto mt-2 max-w-md text-[14px] leading-6 text-[var(--ink-muted)]">
                  Thử rút gọn từ khóa hoặc bỏ bớt điều kiện để xem thêm sản phẩm.
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="mt-5 min-h-11 rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 text-[14px] font-bold text-white transition-colors hover:bg-[var(--brand-hover)]"
                >
                  Xóa bộ lọc
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 sm:gap-3 xl:grid-cols-3">
                {filteredProducts.map((product) => <RetailProductCard key={product.id} product={product} />)}
              </div>
            )}
          </div>
        </div>
      </div>

      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-[#172033]/40 p-0 lg:hidden"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setMobileFiltersOpen(false);
          }}
        >
          <div id="catalog-mobile-filters" ref={mobileFilterDialogRef} role="dialog" aria-modal="true" aria-label="Bộ lọc sản phẩm" className="max-h-[85dvh] w-full overscroll-contain overflow-y-auto rounded-t-[var(--radius)] bg-[var(--surface)] px-5 pb-[calc(env(safe-area-inset-bottom)+20px)] pt-5 shadow-[0_-12px_30px_rgba(23,32,51,0.18)]">
            <div className="mb-5 flex items-center justify-between border-b border-[var(--line)] pb-4">
              <h2 className="text-lg font-extrabold text-[var(--ink)]">Bộ lọc</h2>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="inline-flex size-10 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--line)] text-[var(--ink)]"
                aria-label="Đóng bộ lọc"
              >
                <X size={20} weight="bold" />
              </button>
            </div>
            {filterControls}
            <button
              type="button"
              onClick={() => setMobileFiltersOpen(false)}
              className="mt-6 min-h-12 w-full rounded-[var(--radius-sm)] bg-[var(--brand)] px-4 text-[15px] font-bold text-white"
            >
              Xem {filteredProducts.length} sản phẩm
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
