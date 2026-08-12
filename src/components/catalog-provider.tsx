"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { products as seedProducts, type Product } from "@/lib/catalog";

type CatalogContextValue = {
  products: Product[];
  ready: boolean;
  refresh: () => Promise<void>;
  saveProduct: (product: Product) => Promise<void>;
  deleteProduct: (id: string) => Promise<void>;
};

const CatalogContext = createContext<CatalogContextValue | null>(null);

export function CatalogProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(seedProducts);
  // Seed data is available from the first render (and in SSR), so the grid can
  // show immediately. The background fetch below refreshes it without blocking UI.
  const ready = true;

  const refresh = useCallback(async () => {
    try {
      const response = await fetch("/api/products", { cache: "no-store" });
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) setProducts(data);
      }
    } catch {
      // keep seed data on network error
    }
  }, []);
  useEffect(() => {
    let cancelled = false;
    fetch("/api/products", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => {
        if (!cancelled && Array.isArray(data) && data.length > 0) setProducts(data);
      })
      .catch(() => {
        // keep seed data on network error
      });
    return () => { cancelled = true; };
  }, []);

  const saveProduct = useCallback(async (product: Product) => {
    const response = await fetch("/api/admin/products", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(product) });
    const body = await response.json(); if (!response.ok) throw new Error(body.error ?? "Không thể lưu sản phẩm"); await refresh();
  }, [refresh]);

  const deleteProduct = useCallback(async (id: string) => { const response = await fetch(`/api/admin/products?id=${encodeURIComponent(id)}`, { method: "DELETE" }); const body = await response.json(); if (!response.ok) throw new Error(body.error ?? "Không thể xóa sản phẩm"); await refresh(); }, [refresh]);
  const value = useMemo(() => ({ products, ready, refresh, saveProduct, deleteProduct }), [products, ready, refresh, saveProduct, deleteProduct]);

  return <CatalogContext.Provider value={value}>{children}</CatalogContext.Provider>;
}

export function useCatalog() {
  const value = useContext(CatalogContext);
  if (!value) throw new Error("useCatalog must be used within CatalogProvider");
  return value;
}
