import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "hai_lan_admin";
const MAX_AGE = 60 * 60 * 8;

function secret() { return process.env.ADMIN_SESSION_SECRET ?? "unconfigured"; }
function sign(value: string) { return createHmac("sha256", secret()).update(value).digest("hex"); }

export function createAdminToken() {
  const expires = String(Date.now() + MAX_AGE * 1000);
  return `${expires}.${sign(expires)}`;
}

export function verifyAdminToken(token?: string) {
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = sign(expires);
  if (signature.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
}

export async function isAdmin() { return verifyAdminToken((await cookies()).get(COOKIE_NAME)?.value); }
export const adminCookie = { name: COOKIE_NAME, maxAge: MAX_AGE };

export function verifyPassword(candidate: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected || !process.env.ADMIN_SESSION_SECRET || candidate.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(candidate), Buffer.from(expected));
}
