import { products as seedProducts, type Product } from "./catalog";
import { getSupabaseAdmin } from "./supabase";

type ProductRow = { id: string; slug: string; sku: string; name: string; short_description: string; category: string; category_label: string; price_label: string; availability: Product["availability"]; is_best_seller: boolean; featured_rank: number | null; image_position: string; image_url: string | null; attributes: Record<string, string> };

function fromRow(row: ProductRow): Product { return { id: row.id, slug: row.slug, sku: row.sku, name: row.name, shortDescription: row.short_description, category: row.category, categoryLabel: row.category_label, priceLabel: row.price_label, availability: row.availability, isBestSeller: row.is_best_seller, featuredRank: row.featured_rank ?? undefined, imagePosition: row.image_position, image: row.image_url ?? undefined, attributes: row.attributes ?? {} }; }
function toRow(p: Product) { return { id: p.id, slug: p.slug, sku: p.sku, name: p.name, short_description: p.shortDescription, category: p.category, category_label: p.categoryLabel, price_label: p.priceLabel, availability: p.availability, is_best_seller: p.isBestSeller, featured_rank: p.featuredRank ?? null, image_position: p.imagePosition, image_url: p.image || null, attributes: p.attributes, updated_at: new Date().toISOString() }; }

export async function listProducts(): Promise<Product[]> {
  const db = getSupabaseAdmin(); if (!db) return seedProducts;
  const { data, error } = await db.from("products").select("*").order("featured_rank", { ascending: true, nullsFirst: false });
  if (error) throw error; return (data as ProductRow[]).map(fromRow);
}
export async function upsertProduct(product: Product) { const db = getSupabaseAdmin(); if (!db) throw new Error("Supabase chưa được cấu hình"); const { data, error } = await db.from("products").upsert(toRow(product)).select().single(); if (error) throw error; return fromRow(data as ProductRow); }
export async function removeProduct(id: string) { const db = getSupabaseAdmin(); if (!db) throw new Error("Supabase chưa được cấu hình"); const { error } = await db.from("products").delete().eq("id", id); if (error) throw error; }
export async function seedCatalog() {
  const db = getSupabaseAdmin();
  if (!db) throw new Error("Supabase chưa được cấu hình");
  const legacyIndustrialSeedIds = Array.from({ length: 12 }, (_, index) => `p${String(index + 1).padStart(2, "0")}`);
  const { error } = await db.from("products").upsert(seedProducts.map(toRow));
  if (error) throw error;
  const { error: cleanupError } = await db.from("products").delete().in("id", legacyIndustrialSeedIds);
  if (cleanupError) throw cleanupError;
  return seedProducts.length;
}
