import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/avif"]);
export async function POST(request: Request) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Chưa đăng nhập" }, { status: 401 });
  const db = getSupabaseAdmin(); if (!db) return NextResponse.json({ error: "Supabase chưa được cấu hình" }, { status: 503 });
  const form = await request.formData(); const file = form.get("file");
  if (!(file instanceof File) || !allowed.has(file.type) || file.size > 6 * 1024 * 1024) return NextResponse.json({ error: "Chỉ nhận JPG, PNG, WebP, AVIF tối đa 6 MB" }, { status: 400 });
  const ext = file.name.split(".").pop()?.toLowerCase() || "webp"; const path = `products/${crypto.randomUUID()}.${ext}`;
  const { error } = await db.storage.from("catalog").upload(path, file, { contentType: file.type, cacheControl: "31536000" });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ url: db.storage.from("catalog").getPublicUrl(path).data.publicUrl });
}

