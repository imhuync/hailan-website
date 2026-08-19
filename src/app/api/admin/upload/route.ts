import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { isAdmin } from "@/lib/admin-auth";
import { getSupabaseAdmin } from "@/lib/supabase";

const allowed = new Set(["image/jpeg", "image/png", "image/webp", "image/avif", "image/gif"]);

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Chưa đăng nhập quyền quản trị" }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const file = form.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Vui lòng chọn file hình ảnh hợp lệ" }, { status: 400 });
    }

    if (!allowed.has(file.type) || file.size > 8 * 1024 * 1024) {
      return NextResponse.json({ error: "Chỉ nhận định dạng ảnh JPG, PNG, WebP, AVIF, GIF (tối đa 8 MB)" }, { status: 400 });
    }

    const ext = file.name.split(".").pop()?.toLowerCase() || "webp";
    const filename = `media-${Date.now()}-${Math.random().toString(36).slice(2, 7)}.${ext}`;

    const db = getSupabaseAdmin();
    if (db) {
      try {
        const storagePath = `uploads/${filename}`;
        const { error } = await db.storage.from("catalog").upload(storagePath, file, {
          contentType: file.type,
          cacheControl: "31536000",
        });
        if (!error) {
          const publicUrl = db.storage.from("catalog").getPublicUrl(storagePath).data.publicUrl;
          return NextResponse.json({ url: publicUrl, filename });
        }
      } catch (err) {
        console.warn("Supabase storage upload failed, saving to local public/uploads:", err);
      }
    }

    // Local filesystem upload fallback
    const buffer = Buffer.from(await file.arrayBuffer());
    const uploadDir = path.join(process.cwd(), "public", "uploads");
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const filePath = path.join(uploadDir, filename);
    fs.writeFileSync(filePath, buffer);

    const publicUrl = `/uploads/${filename}`;
    return NextResponse.json({ url: publicUrl, filename });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Tải ảnh lên thất bại. Vui lòng thử lại." }, { status: 500 });
  }
}
