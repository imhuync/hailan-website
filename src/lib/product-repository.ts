import fs from "fs";
import path from "path";
import { products as seedProducts, type Product } from "./catalog";
import { getSupabaseAdmin } from "./supabase";

type ProductRow = {
  id: string;
  slug: string;
  sku: string;
  name: string;
  short_description: string;
  category: string;
  category_label: string;
  price_label: string;
  availability: Product["availability"];
  is_best_seller: boolean;
  featured_rank: number | null;
  image_position: string;
  image_url: string | null;
  attributes: Record<string, string>;
};

const LOCAL_PRODUCTS_FILE = path.join(process.cwd(), "data", "products.json");

function getLocalProducts(): Product[] {
  try {
    if (fs.existsSync(LOCAL_PRODUCTS_FILE)) {
      const raw = fs.readFileSync(LOCAL_PRODUCTS_FILE, "utf-8");
      const list = JSON.parse(raw);
      if (Array.isArray(list) && list.length > 0) {
        return list;
      }
    }
  } catch (err) {
    console.error("Error reading local products.json:", err);
  }
  return seedProducts;
}

function saveLocalProducts(products: Product[]) {
  const dir = path.dirname(LOCAL_PRODUCTS_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(LOCAL_PRODUCTS_FILE, JSON.stringify(products, null, 2), "utf-8");
}

function fromRow(row: ProductRow): Product {
  const seed = seedProducts.find((product) => product.id === row.id || product.slug === row.slug);
  return {
    ...seed,
    id: row.id,
    slug: row.slug,
    sku: row.sku,
    name: row.name,
    shortDescription: row.short_description,
    category: row.category,
    categoryLabel: row.category_label,
    priceLabel: row.price_label,
    availability: row.availability,
    isBestSeller: row.is_best_seller,
    featuredRank: row.featured_rank ?? undefined,
    imagePosition: row.image_position,
    image: row.image_url ?? seed?.image,
    gallery: row.image_url ? [row.image_url] : seed?.gallery,
    attributes: row.attributes ?? {},
  };
}

function toRow(p: Product) {
  return {
    id: p.id,
    slug: p.slug,
    sku: p.sku,
    name: p.name,
    short_description: p.shortDescription,
    category: p.category,
    category_label: p.categoryLabel,
    price_label: p.priceLabel,
    availability: p.availability,
    is_best_seller: p.isBestSeller,
    featured_rank: p.featuredRank ?? null,
    image_position: p.imagePosition,
    image_url: p.image || null,
    attributes: p.attributes,
    updated_at: new Date().toISOString(),
  };
}

export async function listProducts(): Promise<Product[]> {
  const db = getSupabaseAdmin();
  if (!db) {
    return getLocalProducts();
  }
  try {
    const { data, error } = await db.from("products").select("*").order("featured_rank", { ascending: true, nullsFirst: false });
    if (error) throw error;
    const catalog = (data as ProductRow[]).map(fromRow);
    return catalog.length > 0 ? catalog : getLocalProducts();
  } catch (err) {
    console.warn("Supabase query failed, falling back to local storage:", err);
    return getLocalProducts();
  }
}

export async function getStorefrontProducts(): Promise<Product[]> {
  try {
    return await listProducts();
  } catch {
    return getLocalProducts();
  }
}

export async function upsertProduct(product: Product): Promise<Product> {
  const db = getSupabaseAdmin();
  if (db) {
    try {
      const { data, error } = await db.from("products").upsert(toRow(product)).select().single();
      if (!error && data) {
        return fromRow(data as ProductRow);
      }
    } catch (err) {
      console.warn("Supabase upsert failed, saving locally:", err);
    }
  }

  // Local fallback
  const list = [...getLocalProducts()];
  const index = list.findIndex((p) => p.id === product.id || p.slug === product.slug);
  if (index >= 0) {
    list[index] = { ...list[index], ...product };
  } else {
    list.unshift(product);
  }
  saveLocalProducts(list);
  return product;
}

export async function removeProduct(id: string): Promise<void> {
  const db = getSupabaseAdmin();
  if (db) {
    try {
      const { error } = await db.from("products").delete().eq("id", id);
      if (error) console.warn("Supabase delete error:", error);
    } catch (err) {
      console.warn("Supabase delete failed:", err);
    }
  }

  const list = getLocalProducts().filter((p) => p.id !== id);
  saveLocalProducts(list);
}

export async function seedCatalog() {
  const db = getSupabaseAdmin();
  if (db) {
    try {
      const legacyIndustrialSeedIds = Array.from({ length: 12 }, (_, index) => `p${String(index + 1).padStart(2, "0")}`);
      await db.from("products").upsert(seedProducts.map(toRow));
      await db.from("products").delete().in("id", legacyIndustrialSeedIds);
    } catch (err) {
      console.warn("Supabase seed failed:", err);
    }
  }
  saveLocalProducts(seedProducts);
  return seedProducts.length;
}
