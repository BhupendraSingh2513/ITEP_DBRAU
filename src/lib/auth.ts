import crypto from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "dbrau_itep_admin_session";

function getSessionSecret(): string {
  const secret = process.env.ADMIN_JWT_SECRET || process.env.AUTH_SECRET;
  if (!secret || secret.length < 16) {
    throw new Error(
      "Server misconfiguration: ADMIN_JWT_SECRET is missing or too short."
    );
  }
  return secret;
}

function getConfiguredCredentials(): { adminId: string; adminPassword: string } {
  const adminId = process.env.ADMIN_ID;
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (!adminId || !adminPassword) {
    throw new Error(
      "Server misconfiguration: ADMIN_ID or ADMIN_PASSWORD is not configured."
    );
  }
  return { adminId, adminPassword };
}

/**
 * Constant-time string comparison via SHA-256 digests so lengths never leak.
 */
function safeEqual(a: string, b: string): boolean {
  const hashA = crypto.createHash("sha256").update(a, "utf8").digest();
  const hashB = crypto.createHash("sha256").update(b, "utf8").digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

/**
 * Verifies submitted Admin ID & Password against environment credentials.
 */
export function verifyAdminCredentials(
  submittedId: string,
  submittedPassword: string
): boolean {
  const { adminId, adminPassword } = getConfiguredCredentials();
  const idMatch = safeEqual(submittedId.trim(), adminId);
  const pwMatch = safeEqual(submittedPassword, adminPassword);
  return idMatch && pwMatch;
}

/**
 * Signs an admin session payload with HMAC-SHA256.
 */
export function createAdminToken(adminId: string): string {
  const now = Date.now();
  const exp = now + 1000 * 60 * 60 * 12; // 12 hours
  const payload = Buffer.from(
    JSON.stringify({ sub: adminId, role: "admin", iat: now, exp })
  ).toString("base64url");

  const sig = crypto
    .createHmac("sha256", getSessionSecret())
    .update(payload)
    .digest("base64url");

  return `${payload}.${sig}`;
}

/**
 * Verifies an HMAC-SHA256 admin session token and checks expiry.
 */
export function verifyAdminToken(token: string | undefined | null): {
  valid: boolean;
  adminId?: string;
} {
  if (!token || !token.includes(".")) return { valid: false };
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return { valid: false };

  let secret: string;
  try {
    secret = getSessionSecret();
  } catch {
    return { valid: false };
  }

  const expected = crypto
    .createHmac("sha256", secret)
    .update(payload)
    .digest("base64url");

  const sigBuf = Buffer.from(sig);
  const expectedBuf = Buffer.from(expected);
  if (sigBuf.length !== expectedBuf.length) return { valid: false };
  if (!crypto.timingSafeEqual(sigBuf, expectedBuf)) return { valid: false };

  try {
    const parsed = JSON.parse(
      Buffer.from(payload, "base64url").toString("utf8")
    ) as { sub?: string; role?: string; exp?: number };
    const valid = Boolean(
      parsed.role === "admin" &&
        parsed.sub &&
        parsed.exp &&
        parsed.exp > Date.now()
    );
    return valid ? { valid: true, adminId: parsed.sub } : { valid: false };
  } catch {
    return { valid: false };
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminToken(token).valid;
}

export async function getAdminSession(): Promise<{
  authenticated: boolean;
  adminId?: string;
}> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const res = verifyAdminToken(token);
  return { authenticated: res.valid, adminId: res.adminId };
}

/**
 * Server-side API route guard. Returns a 401 NextResponse if unauthenticated,
 * or null if the admin session is valid.
 */
export async function requireAdminAuth() {
  const { NextResponse } = await import("next/server");
  const authed = await isAdminAuthenticated();
  if (!authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  return null;
}
