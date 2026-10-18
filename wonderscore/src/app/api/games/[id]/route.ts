import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getGuestUserId } from "@/lib/guest";

// PUT /api/games/[id] — update an existing game (replace players atomically)
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    let userId: string | null = null;

    if (session?.user?.id) {
      userId = session.user.id;
    } else {
      userId = await getGuestUserId();
    }

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { id } = await params;

    // Verify the game belongs to this user
    const existing = await prisma.game.findFirst({
      where: { id, userId },
      select: { id: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }

    const body = await req.json();
    const { gameType, players } = body as {
      gameType: string;
      players: Array<{
        playerName: string;
        wonderBoard: string;
        wonderSide: string;
        isWinner: boolean;
        totalScore: number;
        scores: {
          wonder: number;
          wealth: number;
          military: number;
          culture: number;
          commerce: number;
          science: number;
          guilds: number;
          projects: number;
          debt: number;
          city: number;
          leaders?: number;
        };
      }>;
    };

    // Delete old players and recreate — keeps the same game ID
    const game = await prisma.$transaction([
      prisma.gamePlayer.deleteMany({ where: { gameId: id } }),
      prisma.game.update({
        where: { id },
        data: {
          gameType,
          playedAt: new Date(),
          players: {
            create: players.map((p) => ({
              playerName: p.playerName || "Unknown",
              wonderBoard: p.wonderBoard,
              wonderSide: p.wonderSide,
              isWinner: p.isWinner,
              totalScore: p.totalScore,
              scoreWonder: p.scores.wonder,
              scoreWealth: p.scores.wealth,
              scoreMilitary: p.scores.military,
              scoreCulture: p.scores.culture,
              scoreCommerce: p.scores.commerce,
              scoreScience: p.scores.science,
              scoreGuilds: p.scores.guilds,
              scoreProjects: p.scores.projects,
              scoreDebt: p.scores.debt,
              scoreCity: p.scores.city,
              scoreLeaders: p.scores.leaders || 0,
            })),
          },
        },
        include: { players: true },
      }),
    ]);

    return NextResponse.json({ game: game[1] });
  } catch (error) {
    console.error("PUT game error:", error);
    return NextResponse.json({ error: "Failed to update game" }, { status: 500 });
  }
}

// DELETE /api/games/[id] — delete a game owned by the current user
export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    const session = await getServerSession(authOptions);
    let userId: string | null = null;

    if (session?.user?.id) {
      userId = session.user.id;
    } else {
      userId = await getGuestUserId();
    }

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { id } = await params;

    // Verify ownership before deleting
    const existing = await prisma.game.findFirst({
      where: { id, userId },
      select: { id: true },
    });

    if (!existing) {
      return NextResponse.json({ error: "Game not found" }, { status: 404 });
    }

    // Players cascade-delete via schema onDelete: Cascade
    await prisma.game.delete({ where: { id } });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE game error:", error);
    return NextResponse.json({ error: "Failed to delete game" }, { status: 500 });
  }
}
