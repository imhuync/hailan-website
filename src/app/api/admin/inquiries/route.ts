import { NextResponse } from "next/server";
import { isAdmin } from "@/lib/admin-auth";
import { getSiteContent, saveSiteContent } from "@/lib/content-repository";

export async function GET() {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Chưa đăng nhập quyền quản trị" }, { status: 401 });
  }

  try {
    const { inquiries } = getSiteContent();
    return NextResponse.json({ inquiries });
  } catch {
    return NextResponse.json({ error: "Lỗi tải danh sách yêu cầu" }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Chưa đăng nhập quyền quản trị" }, { status: 401 });
  }

  try {
    const { id, status } = await request.json();
    const content = getSiteContent();
    const index = content.inquiries.findIndex((item) => item.id === id);
    if (index >= 0) {
      content.inquiries[index].status = status;
      saveSiteContent({ inquiries: content.inquiries });
      return NextResponse.json({ success: true, inquiry: content.inquiries[index] });
    }
    return NextResponse.json({ error: "Không tìm thấy yêu cầu" }, { status: 404 });
  } catch {
    return NextResponse.json({ error: "Lỗi cập nhật trạng thái" }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  if (!(await isAdmin())) {
    return NextResponse.json({ error: "Chưa đăng nhập quyền quản trị" }, { status: 401 });
  }

  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ error: "Thiếu ID" }, { status: 400 });

    const content = getSiteContent();
    content.inquiries = content.inquiries.filter((item) => item.id !== id);
    saveSiteContent({ inquiries: content.inquiries });
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: "Lỗi xóa yêu cầu" }, { status: 500 });
  }
}
