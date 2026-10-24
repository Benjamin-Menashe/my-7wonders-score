import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getGuestUserId, ensureGuestUser, buildGuestCookie } from "@/lib/guest";

function sanitizeScore(value: unknown): number {
  if (value === null || value === undefined || value === "") return 0;
  const num = Number(value);
  if (Number.isNaN(num) || !Number.isFinite(num)) return 0;
  return Math.trunc(num);
}

// GET /api/games — list games for current user
export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    let userId: string | null = null;

    if (session?.user?.id) {
      userId = session.user.id;
    } else {
      userId = await getGuestUserId();
    }

    if (!userId) {
      return NextResponse.json({ games: [] });
    }

    const games = await prisma.game.findMany({
      where: { userId },
      orderBy: { playedAt: "desc" },
      take: 1000,
      select: {
        id: true,
        gameType: true,
        playedAt: true,
        players: {
          orderBy: { totalScore: "desc" },
          select: {
            id: true,
            playerName: true,
            wonderBoard: true,
            wonderSide: true,
            isWinner: true,
            totalScore: true,
            scoreWonder: true,
            scoreWealth: true,
            scoreMilitary: true,
            scoreCulture: true,
            scoreCommerce: true,
            scoreScience: true,
            scoreGuilds: true,
            scoreProjects: true,
            scoreDebt: true,
            scoreCity: true,
            scoreLeaders: true,
          },
        },
      },
    });

    return NextResponse.json(
      { games },
      {
        headers: {
          "Cache-Control": "private, max-age=30, stale-while-revalidate=60",
        },
      }
    );
  } catch (error) {
    console.error("GET games error:", error);
    return NextResponse.json({ error: "Failed to fetch games" }, { status: 500 });
  }
}

// POST /api/games — save a game
export async function POST(req: NextRequest) {
  try {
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

    const body = await req.json();
    const { gameType, players } = body as {
      gameType?: string;
      players?: Array<any>;
    };

    if (!Array.isArray(players) || players.length === 0) {
      return NextResponse.json({ error: "At least one player is required" }, { status: 400 });
    }

    const safeGameType = typeof gameType === "string" && gameType.trim() ? gameType.trim().toLowerCase() : "freeplay";

    const game = await prisma.game.create({
      data: {
        userId,
        gameType: safeGameType,
        players: {
          create: players.map((p, idx) => {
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
          }),
        },
      },
      include: { players: true },
    });

    const response = NextResponse.json({ game }, { status: 201 });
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
    console.error("POST game error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to save game" },
      { status: 500 }
    );
  }
}
