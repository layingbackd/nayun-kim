import { createHmac, timingSafeEqual } from "node:crypto";

function secret() {
  return process.env.ADMIN_PASSWORD || "nayun";
}

export function getAdminPassword() {
  return secret();
}

export function createAdminToken() {
  const exp = Date.now() + 1000 * 60 * 60 * 12;
  const payload = String(exp);
  const sig = createHmac("sha256", secret()).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function isValidAdminToken(token) {
  if (!token || !token.includes(".")) return false;
  const [payload, sig] = token.split(".");
  const expected = createHmac("sha256", secret()).update(payload).digest("hex");
  try {
    const a = Buffer.from(sig);
    const b = Buffer.from(expected);
    if (a.length !== b.length || !timingSafeEqual(a, b)) return false;
  } catch {
    return false;
  }
  return Number(payload) > Date.now();
}

export function getBearerToken(request) {
  const header = request.headers.get("authorization") || "";
  return header.startsWith("Bearer ") ? header.slice(7) : "";
}
