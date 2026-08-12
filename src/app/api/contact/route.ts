import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase";

const contactSchema = z.object({ name: z.string().min(2).max(120), company: z.string().max(160).optional(), email: z.string().email(), phone: z.string().max(30).optional(), product: z.string().max(100).optional(), message: z.string().min(10).max(5000), website: z.string().max(0).optional() });
const attempts = new Map<string, { count: number; until: number }>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local"; const now = Date.now(); const current = attempts.get(ip);
  if (current && current.until > now && current.count >= 5) return NextResponse.json({ error: "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau." }, { status: 429 });
  attempts.set(ip, current && current.until > now ? { ...current, count: current.count + 1 } : { count: 1, until: now + 10 * 60 * 1000 });
  const parsed = contactSchema.safeParse(await request.json()); if (!parsed.success || parsed.data.website) return NextResponse.json({ error: "Thông tin chưa hợp lệ" }, { status: 400 });
  const db = getSupabaseAdmin(); if (!db) return NextResponse.json({ error: "Kênh liên hệ chưa được cấu hình. Vui lòng dùng hotline hoặc email." }, { status: 503 });
  const { website: _, ...payload } = parsed.data; void _;
  const { error } = await db.from("contact_requests").insert({ ...payload, status: "new", source: "website" });
  if (error) return NextResponse.json({ error: "Không thể lưu yêu cầu lúc này" }, { status: 500 });
  return NextResponse.json({ ok: true, message: "Đã nhận yêu cầu. Đội ngũ sẽ phản hồi sớm." });
}

