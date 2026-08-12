import { NextResponse } from "next/server";
import { adminCookie, createAdminToken, isAdmin, verifyPassword } from "@/lib/admin-auth";

export async function GET() { return NextResponse.json({ authenticated: await isAdmin(), configured: Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_SESSION_SECRET) }); }
export async function POST(request: Request) { const { password } = await request.json(); if (!verifyPassword(password ?? "")) return NextResponse.json({ error: "Mật khẩu không đúng" }, { status: 401 }); const response = NextResponse.json({ ok: true }); response.cookies.set(adminCookie.name, createAdminToken(), { httpOnly: true, sameSite: "strict", secure: process.env.NODE_ENV === "production", path: "/", maxAge: adminCookie.maxAge }); return response; }
export async function DELETE() { const response = NextResponse.json({ ok: true }); response.cookies.set(adminCookie.name, "", { httpOnly: true, path: "/", maxAge: 0 }); return response; }
