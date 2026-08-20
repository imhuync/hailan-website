"use client";

export interface ViewedProductItem {
  id?: string;
  slug: string;
  name: string;
  image: string;
  priceLabel: string;
  categoryLabel?: string;
  viewedAt: number;
}

const STORAGE_KEY = "hailan_recently_viewed_v1";
const MAX_ITEMS = 12;

export function getRecentlyViewed(): ViewedProductItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed;
    }
  } catch (err) {
    console.error("Failed to read recently viewed products:", err);
  }
  return [];
}

export function saveRecentlyViewed(product: {
  id?: string;
  slug: string;
  name: string;
  image?: string;
  priceLabel?: string;
  categoryLabel?: string;
}) {
  if (typeof window === "undefined" || !product?.slug) return;
  try {
    const current = getRecentlyViewed();
    const filtered = current.filter((item) => item.slug !== product.slug);
    const updated: ViewedProductItem[] = [
      {
        id: product.id,
        slug: product.slug,
        name: product.name,
        image: product.image || "/images/cat_tv.jpg",
        priceLabel: product.priceLabel || "Liên hệ báo giá",
        categoryLabel: product.categoryLabel,
        viewedAt: Date.now(),
      },
      ...filtered,
    ].slice(0, MAX_ITEMS);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("hailan:recently_viewed_updated"));
  } catch (err) {
    console.error("Failed to save recently viewed product:", err);
  }
}

export function removeRecentlyViewed(slug: string) {
  if (typeof window === "undefined") return;
  try {
    const current = getRecentlyViewed();
    const updated = current.filter((item) => item.slug !== slug);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    window.dispatchEvent(new Event("hailan:recently_viewed_updated"));
  } catch (err) {
    console.error("Failed to remove item:", err);
  }
}

export function clearRecentlyViewed() {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORAGE_KEY);
    window.dispatchEvent(new Event("hailan:recently_viewed_updated"));
  } catch (err) {
    console.error("Failed to clear recently viewed products:", err);
  }
}
