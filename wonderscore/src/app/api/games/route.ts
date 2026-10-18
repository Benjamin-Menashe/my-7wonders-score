import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/db";
import { getGuestUserId } from "@/lib/guest";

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
            scoreWealth: true,
            scoreMilitary: true,
            scoreCulture: true,
            scoreScience: true,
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

    if (session?.user?.id) {
      userId = session.user.id;
    } else {
      userId = await getGuestUserId();
    }

    if (!userId) {
      return NextResponse.json({ error: "Not authenticated" }, { status: 401 });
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

    const game = await prisma.game.create({
      data: {
        userId,
        gameType,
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
    });

    return NextResponse.json({ game }, { status: 201 });
  } catch (error) {
    console.error("POST game error:", error);
    return NextResponse.json({ error: "Failed to save game" }, { status: 500 });
  }
}
