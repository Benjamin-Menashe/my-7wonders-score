import { cookies } from "next/headers";
import { prisma } from "@/lib/db";

export const GUEST_TOKEN_COOKIE = "7w_guest_token";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 365; // 365 days

export async function getOrCreateGuestUser(token: string) {
  return prisma.user.findUnique({ where: { guestToken: token } });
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
  const cookieStore = await cookies();
  const token = cookieStore.get(GUEST_TOKEN_COOKIE)?.value;
  if (!token) return null;
  const user = await getOrCreateGuestUser(token);
  return user?.id ?? null;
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
