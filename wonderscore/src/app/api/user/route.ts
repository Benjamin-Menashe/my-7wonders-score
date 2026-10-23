import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";

export async function PATCH(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    const { displayName } = await req.json();
    const newDisplayName = (displayName || "").trim();
    if (!newDisplayName) {
      return NextResponse.json({ error: "Display name cannot be empty" }, { status: 400 });
    }

    const currentUser = await prisma.user.findUnique({
      where: { id: session.user.id },
      select: { displayName: true, name: true, email: true },
    });

    const oldNames = new Set<string>();
    if (currentUser?.displayName?.trim()) oldNames.add(currentUser.displayName.trim());
    if (currentUser?.name?.trim()) oldNames.add(currentUser.name.trim());
    if (currentUser?.email) {
      const prefix = currentUser.email.split("@")[0].trim();
      if (prefix) oldNames.add(prefix);
    }

    const user = await prisma.user.update({
      where: { id: session.user.id },
      data: { displayName: newDisplayName },
    });

    // Update existing boards for this user matching old nicknames so stats are never lost
    const userGames = await prisma.game.findMany({
      where: { userId: session.user.id },
      select: { id: true },
    });
    const gameIds = userGames.map((g) => g.id);

    if (gameIds.length > 0 && oldNames.size > 0) {
      for (const oldName of oldNames) {
        if (oldName.toLowerCase() !== newDisplayName.toLowerCase()) {
          await prisma.gamePlayer.updateMany({
            where: {
              gameId: { in: gameIds },
              playerName: { equals: oldName, mode: "insensitive" },
            },
            data: { playerName: newDisplayName },
          });
        }
      }
    }

    return NextResponse.json({ success: true, displayName: user.displayName });
  } catch (error) {
    console.error("User PATCH error:", error);
    return NextResponse.json({ error: "Update failed" }, { status: 500 });
  }
}
