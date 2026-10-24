import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma, ensureDbSchema } from "@/lib/db";
import { getGuestUserId, ensureGuestUser, buildGuestCookie } from "@/lib/guest";

function sanitizeScore(value: unknown): number {
  if (value === null || value === undefined || value === "") return 0;
  const num = Number(value);
  if (Number.isNaN(num) || !Number.isFinite(num)) return 0;
  return Math.trunc(num);
}

// PUT /api/games/[id] — update an existing game (or create if not found)
export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  try {
    await ensureDbSchema();
    const session = await getServerSession(authOptions);
    let userId: string | null = null;
    let newGuestToken: string | null = null;

    if (session?.user?.id) {
      userId = session.user.id;
    } else {
      const guest = await ensureGuestUser();
      userId = guest.userId;
      if (guest.isNewCookie) {
        newGuestToken = guest.token;
      }
    }

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
    }

    const { id } = await params;
    const body = await req.json();
    const { gameType, players } = body as {
      gameType?: string;
      players?: Array<any>;
    };

    if (!Array.isArray(players) || players.length === 0) {
      return NextResponse.json({ error: "At least one player is required" }, { status: 400 });
    }

    const safeGameType = typeof gameType === "string" && gameType.trim() ? gameType.trim().toLowerCase() : "freeplay";

    const formattedPlayers = players.map((p, idx) => {
      const scores = p?.scores || {};
      return {
        playerName: typeof p?.playerName === "string" && p.playerName.trim() ? p.playerName.trim().slice(0, 50) : `Player ${idx + 1}`,
        wonderBoard: typeof p?.wonderBoard === "string" ? p.wonderBoard.trim().toLowerCase() : "",
        wonderSide: p?.wonderSide === "night" ? "night" : "day",
        isWinner: Boolean(p?.isWinner),
        totalScore: sanitizeScore(p?.totalScore),
        scoreWonder: sanitizeScore(scores.wonder),
        scoreWealth: sanitizeScore(scores.wealth),
        scoreMilitary: sanitizeScore(scores.military),
        scoreCulture: sanitizeScore(scores.culture),
        scoreCommerce: sanitizeScore(scores.commerce),
        scoreScience: sanitizeScore(scores.science),
        scoreGuilds: sanitizeScore(scores.guilds),
        scoreProjects: sanitizeScore(scores.projects),
        scoreDebt: sanitizeScore(scores.debt),
        scoreCity: sanitizeScore(scores.city),
        scoreLeaders: sanitizeScore(scores.leaders),
      };
    });

    // Check if the game belongs to this user
    const existing = await prisma.game.findFirst({
      where: { id, userId },
      select: { id: true },
    });

    const executeSave = async () => {
      if (!existing) {
        return prisma.game.create({
          data: {
            id: id.length > 10 ? id : undefined,
            userId,
            gameType: safeGameType,
            players: {
              create: formattedPlayers,
            },
          },
          include: { players: true },
        });
      } else {
        const tx = await prisma.$transaction([
          prisma.gamePlayer.deleteMany({ where: { gameId: id } }),
          prisma.game.update({
            where: { id },
            data: {
              gameType: safeGameType,
              playedAt: new Date(),
              players: {
                create: formattedPlayers,
              },
            },
            include: { players: true },
          }),
        ]);
        return tx[1];
      }
    };

    let gameResult;
    try {
      gameResult = await executeSave();
    } catch (saveErr) {
      if (saveErr instanceof Error && saveErr.message.includes("scoreLeaders")) {
        await prisma.$executeRawUnsafe(
          `ALTER TABLE "GamePlayer" ADD COLUMN IF NOT EXISTS "scoreLeaders" INTEGER NOT NULL DEFAULT 0;`
        );
        gameResult = await executeSave();
      } else {
        throw saveErr;
      }
    }

    const response = NextResponse.json({ game: gameResult });
    if (newGuestToken) {
      const cookieDef = buildGuestCookie(newGuestToken);
      response.cookies.set(cookieDef.name, cookieDef.value, {
        httpOnly: cookieDef.httpOnly,
        secure: cookieDef.secure,
        sameSite: cookieDef.sameSite,
        maxAge: cookieDef.maxAge,
        path: cookieDef.path,
      });
    }
    return response;
  } catch (error) {
    console.error("PUT game error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to update game" },
      { status: 500 }
    );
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
