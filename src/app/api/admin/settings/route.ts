import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getSiteContent, saveSiteContent, type SiteContentData } from "@/lib/content-repository";

export async function GET() {
  try {
    const data = getSiteContent();
    return NextResponse.json(data);
  } catch (error) {
    console.error("Error fetching settings:", error);
    return NextResponse.json({ error: "Không thể tải dữ liệu cài đặt" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Chưa đăng nhập quyền quản trị" }, { status: 401 });
  }

  try {
    const body: Partial<SiteContentData> = await request.json();
    const updated = saveSiteContent(body);
    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Error saving settings:", error);
    return NextResponse.json({ error: "Không thể lưu cài đặt" }, { status: 500 });
  }
}
