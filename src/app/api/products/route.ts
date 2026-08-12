import { NextResponse } from "next/server";
import { listProducts } from "@/lib/product-repository";

export async function GET() { try { return NextResponse.json(await listProducts(), { headers: { "Cache-Control": "no-store" } }); } catch { return NextResponse.json({ error: "Không thể tải catalog" }, { status: 500 }); } }
