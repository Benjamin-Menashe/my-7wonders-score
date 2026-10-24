import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

export const GUEST_TOKEN_COOKIE = "7w_guest_token";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 365 days

export async function getOrCreateGuestUser(token: string) {
  const existing = await prisma.user.findUnique({ where: { guestToken: token } });
  if (existing) return existing;
  return prisma.user.create({
    data: {
      isGuest: true,
      guestToken: token,
      displayName: "Guest",
    },
  });
}

export async function createGuestUser() {
  const { randomUUID } = await import("crypto");
  const token = randomUUID();
  const user = await prisma.user.create({
    data: {
      isGuest: true,
      guestToken: token,
      displayName: "Guest",
    },
  });
  return { user, token };
}

export async function getGuestUserId(): Promise<string | null> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(GUEST_TOKEN_COOKIE)?.value;
    if (!token) return null;
    const user = await getOrCreateGuestUser(token);
    return user?.id ?? null;
  } catch (e) {
    console.error("getGuestUserId error:", e);
    return null;
  }
}

export async function ensureGuestUser(): Promise<{ userId: string; token: string; isNewCookie: boolean }> {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get(GUEST_TOKEN_COOKIE)?.value;
    if (token) {
      const user = await getOrCreateGuestUser(token);
      if (user) {
        return { userId: user.id, token, isNewCookie: false };
      }
    }
  } catch (e) {
    console.error("ensureGuestUser recovery error:", e);
  }
  const { user, token } = await createGuestUser();
  return { userId: user.id, token, isNewCookie: true };
}

export function buildGuestCookie(token: string) {
  return {
    name: GUEST_TOKEN_COOKIE,
    value: token,
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    maxAge: COOKIE_MAX_AGE,
    path: "/",
  };
}
