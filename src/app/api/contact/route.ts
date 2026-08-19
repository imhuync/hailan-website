import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin } from "@/lib/supabase";
import { addCustomerInquiry } from "@/lib/content-repository";

const contactSchema = z.object({
  name: z.string().min(2).max(120),
  company: z.string().max(160).optional(),
  email: z.string().email(),
  phone: z.string().max(30).optional(),
  product: z.string().max(100).optional(),
  message: z.string().min(5).max(5000),
  website: z.string().max(0).optional(),
});

const attempts = new Map<string, { count: number; until: number }>();

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0] ?? "local";
  const now = Date.now();
  const current = attempts.get(ip);

  if (current && current.until > now && current.count >= 10) {
    return NextResponse.json({ error: "Bạn đã gửi quá nhiều yêu cầu. Vui lòng thử lại sau." }, { status: 429 });
  }

  attempts.set(ip, current && current.until > now ? { ...current, count: current.count + 1 } : { count: 1, until: now + 10 * 60 * 1000 });

  const body = await request.json();
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success || parsed.data.website) {
    return NextResponse.json({ error: "Thông tin chưa hợp lệ. Vui lòng kiểm tra lại họ tên, email và nội dung." }, { status: 400 });
  }

  const { name, email, phone, product, message } = parsed.data;

  // Save to persistent content repository for Admin dashboard view
  try {
    addCustomerInquiry({
      customerName: name,
      email,
      phone: phone || "Chưa cung cấp",
      serviceType: product || "Tư vấn thiết bị / Báo giá",
      notes: message,
    });
  } catch (err) {
    console.error("Failed to save customer inquiry locally:", err);
  }

  // Also sync to Supabase if configured
  const db = getSupabaseAdmin();
  if (db) {
    try {
      await db.from("contact_requests").insert({
        name,
        email,
        phone,
        product,
        message,
        status: "new",
        source: "website",
      });
    } catch (err) {
      console.warn("Supabase contact sync failed:", err);
    }
  }

  return NextResponse.json({
    ok: true,
    message: "Điện máy Hải Lan đã nhận thông tin. Đội ngũ tư vấn sẽ liên hệ lại với quý khách trong thời gian sớm nhất!",
  });
}
