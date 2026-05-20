import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/db";
import { getGuestUserId } from "@/lib/guest";
import { cookies } from "next/headers";

// POST /api/auth/register
export async function POST(req: NextRequest) {
  try {
    const { email, password, displayName } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing && !existing.isGuest) {
      return NextResponse.json({ error: "Email already registered" }, { status: 400 });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    // Check if there's a guest user to migrate
    const guestUserId = await getGuestUserId();

    if (guestUserId && guestUserId !== existing?.id) {
      // Upgrade guest account to registered
      const updatedUser = await prisma.user.update({
        where: { id: guestUserId },
        data: {
          email,
          passwordHash,
          displayName: displayName || email.split("@")[0],
          isGuest: false,
          guestToken: null,
        },
      });
      return NextResponse.json({ success: true, userId: updatedUser.id, migrated: true });
    }

    const user = await prisma.user.create({
      data: {
        email,
        passwordHash,
        displayName: displayName || email.split("@")[0],
        isGuest: false,
      },
    });

    return NextResponse.json({ success: true, userId: user.id });
  } catch (error) {
    console.error("Register error:", error);
    return NextResponse.json({ error: "Registration failed" }, { status: 500 });
  }
}
