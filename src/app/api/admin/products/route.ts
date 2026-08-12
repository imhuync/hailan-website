import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { productSchema } from "@/lib/product-schema";
import { removeProduct, seedCatalog, upsertProduct } from "@/lib/product-repository";

export async function POST(request: Request) { if (!(await isAdmin())) return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 }); try { if (new URL(request.url).searchParams.get("seed") === "1") return NextResponse.json({ count: await seedCatalog() }); const parsed = productSchema.safeParse(await request.json()); if (!parsed.success) return NextResponse.json({ error: "Dữ liệu không hợp lệ", issues: parsed.error.flatten() }, { status: 400 }); return NextResponse.json(await upsertProduct(parsed.data)); } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Không thể lưu" }, { status: 500 }); } }
export async function DELETE(request: Request) { if (!(await isAdmin())) return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 }); const id = new URL(request.url).searchParams.get("id"); if (!id) return NextResponse.json({ error: "Thiếu id" }, { status: 400 }); try { await removeProduct(id); return NextResponse.json({ ok: true }); } catch (error) { return NextResponse.json({ error: error instanceof Error ? error.message : "Không thể xóa" }, { status: 500 }); } }
