"use client";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Link from "next/link";
import Header from "@/components/layout/Header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { BarChart2, ArrowLeft, Star, Edit2, Check, X, Sun, MoonStar, Trophy, Crown, Brain, ChevronDown, ChevronUp, HelpCircle, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { BOARD_LABELS } from "@/data/boards";

interface GamePlayer {
  id: string;
  playerName: string;
  wonderBoard: string;
  wonderSide: string;
  isWinner: boolean;
  totalScore: number;
  scoreWonder?: number;
  scoreWealth: number;
  scoreMilitary: number;
  scoreCulture: number;
  scoreCommerce?: number;
  scoreScience: number;
  scoreGuilds?: number;
  scoreProjects?: number;
  scoreDebt?: number;
  scoreCity?: number;
  scoreLeaders?: number;
}

interface Game {
  id: string;
  gameType: string;
  playedAt: string;
  players: GamePlayer[];
}

export default function ProfilePage() {
  const { data: session, status, update } = useSession();
  const router = useRouter();
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingName, setEditingName] = useState(false);
  const [newName, setNewName] = useState("");
  const [isHistoryExpanded, setIsHistoryExpanded] = useState(false);
  const [showAIAnalysis, setShowAIAnalysis] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);
  const { toast } = useToast();

  const isGuest = status === "unauthenticated";

  useEffect(() => {
    if (status !== "loading") {
      fetch("/api/games")
        .then((r) => r.json())
        .then((data) => setGames(data.games || []))
        .catch(() => {})
        .finally(() => setLoading(false));
    }
  }, [status]);

  const deleteGame = async (id: string) => {
    setDeleting(true);
    try {
      const res = await fetch(`/api/games/${id}`, { method: "DELETE" });
      if (res.ok) {
        setGames((prev) => prev.filter((g) => g.id !== id));
        toast({ title: "Game deleted", duration: 1000 });
      } else {
        throw new Error();
      }
    } catch {
      toast({ title: "Delete failed", description: "Could not delete the game.", variant: "destructive" });
    } finally {
      setDeleting(false);
      setConfirmDeleteId(null);
    }
  };

  const saveDisplayName = async () => {
    if (!newName.trim()) return;
    const res = await fetch("/api/user", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ displayName: newName.trim() }),
    });
    if (res.ok) {
      await update({ displayName: newName.trim() });
      setEditingName(false);
      // Re-fetch games so that updated player names in database are reflected
      fetch("/api/games")
        .then((r) => r.json())
        .then((data) => setGames(data.games || []))
        .catch(() => {});
      toast({ title: "Name updated!", duration: 1000 });
    } else {
      toast({ title: "Failed to update name", variant: "destructive" });
    }
  };

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50">
        <div className="text-amber-800 text-xl animate-pulse">Loading…</div>
      </div>
    );
  }

  const displayName = isGuest ? "Guest" : (session?.user?.displayName || session?.user?.name || "Player");
  const normDisplayName = displayName.trim().toLowerCase();

  // Alternative names for fallback matching (e.g. before nickname update propagated)
  const altNames = new Set<string>([normDisplayName]);
  if (session?.user?.name?.trim()) altNames.add(session.user.name.trim().toLowerCase());
  if (session?.user?.email) {
    const prefix = session.user.email.split("@")[0].trim().toLowerCase();
    if (prefix) altNames.add(prefix);
  }

  // Filter games: match players with user display name or fallback to primary player (game.players[0])
  const userGameEntries: Array<{ game: Game; player: GamePlayer }> = [];

  games.forEach((game) => {
    if (!game.players || game.players.length === 0) return;

    const directMatches = game.players.filter(
      (p) => p.playerName.trim().toLowerCase() === normDisplayName
    );

    if (directMatches.length > 0) {
      directMatches.forEach((player) => {
        userGameEntries.push({ game, player });
      });
    } else {
      const altMatches = game.players.filter((p) =>
        altNames.has(p.playerName.trim().toLowerCase())
      );
      if (altMatches.length > 0) {
        altMatches.forEach((player) => {
          userGameEntries.push({ game, player });
        });
      } else {
        // Fallback: If player name didn't match profile name (e.g. Freeplay with "Player 1" or Guest),
        // attribute game.players[0] (primary player's board) to the session owner
        userGameEntries.push({ game, player: game.players[0] });
      }
    }
  });

  // Stats Calculations
  const totalGames = userGameEntries.length;
  const mainPlayers = userGameEntries.map((e) => e.player);
  const wins = mainPlayers.filter((p) => p.isWinner).length;
  const dayWins = mainPlayers.filter((p) => p.isWinner && p.wonderSide === "day").length;
  const nightWins = mainPlayers.filter((p) => p.isWinner && p.wonderSide === "night").length;

  const boardCounts: Record<string, number> = {};
  mainPlayers.forEach((p) => {
    const b = (p.wonderBoard || "").trim().toLowerCase();
    if (b && b !== "unassigned") {
      boardCounts[b] = (boardCounts[b] || 0) + 1;
    }
  });
  const favoriteBoard = Object.entries(boardCounts).reduce((a, b) => (a[1] > b[1] ? a : b), ["None", 0])[0];

  const topScoreEntry = userGameEntries.length > 0
    ? userGameEntries.reduce((prev, curr) => (curr.player.totalScore > prev.player.totalScore ? curr : prev))
    : null;

  const avgScore = totalGames > 0 ? Math.round(mainPlayers.reduce((s, p) => s + p.totalScore, 0) / totalGames) : 0;
  const avgWonder = totalGames > 0 ? (mainPlayers.reduce((s, p) => s + (p.scoreWonder || 0), 0) / totalGames).toFixed(1) : 0;
  const avgWealth = totalGames > 0 ? (mainPlayers.reduce((s, p) => s + (p.scoreWealth || 0), 0) / totalGames).toFixed(1) : 0;
  const avgMilitary = totalGames > 0 ? (mainPlayers.reduce((s, p) => s + (p.scoreMilitary || 0), 0) / totalGames).toFixed(1) : 0;
  const avgCulture = totalGames > 0 ? (mainPlayers.reduce((s, p) => s + (p.scoreCulture || 0), 0) / totalGames).toFixed(1) : 0;
  const avgScience = totalGames > 0 ? (mainPlayers.reduce((s, p) => s + (p.scoreScience || 0), 0) / totalGames).toFixed(1) : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDF5F0] via-[#F8E8E0] to-[#FDF5F0] pb-12">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-6 space-y-3">

        {/* Player Card */}
        <Card className="border-2 border-[#E2725B]/20 shadow-lg overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-[#E2725B] to-[#C5A028]" />
          <CardHeader className="bg-gradient-to-r from-[#FFF9F5] to-[#FDF5F0]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-amber-700 flex items-center justify-center text-white text-3xl font-bold shadow-inner border-2 border-white/20">
                  {displayName.charAt(0).toUpperCase()}
                </div>
                {isGuest ? (
                  <div>
                    <h2 className="text-2xl font-bold text-amber-900">Guest Explorer</h2>
                    <Link href="/auth/login">
                      <Button size="sm" variant="outline" className="mt-1.5 border-amber-400 text-amber-800 hover:bg-amber-100 text-xs">
                        Sign in to save history
                      </Button>
                    </Link>
                  </div>
                ) : editingName ? (
                  <div className="flex items-center gap-2">
                    <Input value={newName} onChange={(e) => setNewName(e.target.value)} className="h-9 w-48 border-amber-300 focus:ring-amber-500" placeholder="Display name" autoFocus onKeyDown={(e) => { if (e.key === "Enter") saveDisplayName(); if (e.key === "Escape") setEditingName(false); }} />
                    <Button size="sm" variant="ghost" className="hover:bg-green-50" onClick={saveDisplayName}><Check className="w-5 h-5 text-green-600" /></Button>
                    <Button size="sm" variant="ghost" className="hover:bg-red-50" onClick={() => setEditingName(false)}><X className="w-5 h-5 text-red-500" /></Button>
                  </div>
                ) : (
                  <div>
                    <div className="flex items-center gap-2">
                      <h2 className="text-2xl font-bold text-amber-900">{displayName}</h2>
                      <button onClick={() => { setNewName(displayName); setEditingName(true); }} className="text-amber-500 hover:text-amber-700 transition-colors"><Edit2 className="w-4 h-4" /></button>
                    </div>
                    <p className="text-sm text-amber-600 font-medium">{session?.user?.email}</p>
                  </div>
                )}
              </div>
            </div>
          </CardHeader>
        </Card>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {/* Games Played */}
          <Card className="border-amber-100 shadow-sm h-full flex flex-col">
            <CardContent className="p-3 flex-1 flex flex-col justify-between">
              <div className="text-2xl font-bold text-slate-800 leading-none mb-1">{totalGames}</div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-auto">Games played</div>
            </CardContent>
          </Card>

          {/* Games Won */}
          <Card className="border-amber-100 shadow-sm h-full flex flex-col">
            <CardContent className="p-3 flex-1 flex flex-col justify-between relative">
              <div className="flex justify-between items-start">
                <div className="text-2xl font-bold text-slate-800 leading-none">{wins}</div>
                <div className="flex flex-col text-right">
                  <div className="text-[10px] font-black text-blue-400 flex items-center gap-1 justify-end"><Sun className="w-3 h-3" /> {dayWins}</div>
                  <div className="text-[10px] font-black text-blue-900 flex items-center gap-1 justify-end"><MoonStar className="w-3 h-3" /> {nightWins}</div>
                </div>
              </div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-auto">Games won</div>
            </CardContent>
          </Card>

          {/* Top Score */}
          <Card className="border-amber-100 shadow-sm h-full flex flex-col">
            <CardContent className="p-3 flex-1 flex flex-col justify-between">
              <div className="flex justify-between items-start">
                <div className="text-2xl font-bold text-slate-800 leading-none">
                  {topScoreEntry?.player?.totalScore || 0}
                </div>
                {topScoreEntry && (
                  <div className="flex flex-col text-right text-[9px] font-bold leading-tight">
                    <div className="flex justify-end mb-0.5">
                      {topScoreEntry.player.wonderSide === 'day' ? 
                        <Sun className="w-3.5 h-3.5 text-blue-400" /> : 
                        <MoonStar className="w-3.5 h-3.5 text-blue-900" />
                      }
                    </div>
                    <span className="text-slate-500">
                      {topScoreEntry.player.wonderBoard && topScoreEntry.player.wonderBoard !== "unassigned"
                        ? (BOARD_LABELS[topScoreEntry.player.wonderBoard.toLowerCase() as keyof typeof BOARD_LABELS] || topScoreEntry.player.wonderBoard)
                        : "—"}
                    </span>
                    <span className="text-slate-500">{new Date(topScoreEntry.game.playedAt).toLocaleDateString()}</span>
                  </div>
                )}
              </div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-auto">Top score</div>
            </CardContent>
          </Card>

          {/* Favorite Board */}
          <Card className="border-amber-100 shadow-sm h-full flex flex-col">
            <CardContent className="p-3 flex-1 flex flex-col justify-between">
              <div className="text-xl font-bold text-slate-800 truncate leading-none mb-1">
                {favoriteBoard === "None" ? "None" : (BOARD_LABELS[favoriteBoard as keyof typeof BOARD_LABELS] || favoriteBoard)}
              </div>
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-auto">Favorite Board</div>
            </CardContent>
          </Card>
        </div>

        {/* Average Score (Wide Box) */}
        <Card className="border-amber-100 shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex flex-col flex-shrink-0">
                <div className="text-3xl font-bold text-slate-800 leading-none mb-1">{avgScore}</div>
                <div className="text-xs font-bold text-slate-400 uppercase tracking-wider">Average</div>
              </div>
              <div className="grid grid-cols-5 gap-1.5 flex-1 max-w-lg">
                <div className="text-center bg-amber-200 p-2 rounded border border-amber-300/50">
                  <div className="text-[8px] text-black font-black uppercase tracking-tighter">Wonder</div>
                  <div className="text-xs font-black text-black">{avgWonder}</div>
                </div>
                <div className="text-center bg-slate-300 p-2 rounded border border-slate-400/30">
                  <div className="text-[8px] text-black font-black uppercase tracking-tighter">Wealth</div>
                  <div className="text-xs font-black text-black">{avgWealth}</div>
                </div>
                <div className="text-center bg-red-200 p-2 rounded border border-red-300/50">
                  <div className="text-[8px] text-black font-black uppercase tracking-tighter">Military</div>
                  <div className="text-xs font-black text-black">{avgMilitary}</div>
                </div>
                <div className="text-center bg-blue-200 p-2 rounded border border-blue-300/50">
                  <div className="text-[8px] text-black font-black uppercase tracking-tighter">Culture</div>
                  <div className="text-xs font-black text-black">{avgCulture}</div>
                </div>
                <div className="text-center bg-green-200 p-2 rounded border border-green-300/50">
                  <div className="text-[8px] text-black font-black uppercase tracking-tighter">Science</div>
                  <div className="text-xs font-black text-black">{avgScience}</div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Game History */}
        <Card className="border-amber-200 overflow-hidden">
          <CardHeader className="cursor-pointer hover:bg-amber-50 transition-colors py-4 px-6 border-b" onClick={() => setIsHistoryExpanded(!isHistoryExpanded)}>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2 text-amber-900">
                <BarChart2 className="w-5 h-5 text-amber-700" /> Game History
              </CardTitle>
              {isHistoryExpanded ? <ChevronUp className="w-5 h-5 text-amber-400" /> : <ChevronDown className="w-5 h-5 text-amber-400" />}
            </div>
          </CardHeader>
          <CardContent className={`p-0 transition-all duration-300 ease-in-out ${isHistoryExpanded ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
            {userGameEntries.length === 0 ? (
              <p className="text-center text-gray-500 py-8">No games saved yet. Start playing!</p>
            ) : (
              <div className="divide-y divide-amber-100">
                {userGameEntries.map(({ game, player }) => {
                  const isVictory = player.isWinner;
                  const date = new Date(game.playedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
                  return (
                    <div key={`${game.id}-${player.id}`} className="p-4 flex items-center justify-between hover:bg-amber-50/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center text-lg ${isVictory ? 'bg-yellow-100' : 'bg-slate-100'}`}>
                          {isVictory ? <Crown className="w-5 h-5 text-yellow-600" /> : <BarChart2 className="w-5 h-5 text-slate-400" />}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            {player.wonderBoard && player.wonderBoard !== "unassigned" && (
                              player.wonderSide === 'day'
                                ? <Sun className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                                : <MoonStar className="w-3.5 h-3.5 text-blue-900 shrink-0" />
                            )}
                            <span className="font-bold text-slate-900">
                              {player.wonderBoard && player.wonderBoard !== "unassigned"
                                ? (BOARD_LABELS[player.wonderBoard.toLowerCase() as keyof typeof BOARD_LABELS] || player.wonderBoard)
                                : "—"}
                            </span>
                          </div>
                          <div className="text-xs text-slate-400">{date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <div className="text-lg font-black text-slate-800">{player.totalScore} <span className="text-[10px] font-bold text-slate-400 uppercase">pts</span></div>
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setConfirmDeleteId(game.id)}
                          className="h-7 w-7 p-0 text-slate-300 hover:text-red-500 hover:bg-red-50"
                          title="Delete game"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Delete confirmation dialog */}
        <AlertDialog open={confirmDeleteId !== null} onOpenChange={(open) => { if (!open) setConfirmDeleteId(null); }}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete this game?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently remove the game from your history. This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={deleting}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                disabled={deleting}
                onClick={() => confirmDeleteId && deleteGame(confirmDeleteId)}
                className="bg-red-600 hover:bg-red-700 text-white"
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <div className="flex flex-col items-center gap-4 pt-4 pb-8">
          <Button 
            variant="outline" 
            onClick={() => setShowAIAnalysis(!showAIAnalysis)}
            className="border-amber-400/50 text-amber-900 hover:bg-amber-50 text-sm gap-2"
          >
            <Brain className="w-4 h-4" /> AI Analysis
          </Button>

          {/* AI Analysis Box */}
          {showAIAnalysis && (
            <Card className="w-full border-2 border-amber-400 bg-amber-50 animate-in fade-in slide-in-from-bottom-4 duration-300">
              <CardContent className="p-4 flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center flex-shrink-0">
                  <Brain className="w-7 h-7 text-amber-700" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-amber-900 flex items-center gap-2">
                    AI Performance Analysis
                    <Badge variant="outline" className="text-[10px] uppercase border-amber-300 text-amber-700">Beta</Badge>
                  </h3>
                  <p className="text-amber-800 text-sm italic">
                    {isGuest ? "This feature is only available for signed up users." : "\"You're a great player! Keep building those wonders.\""}
                  </p>
                </div>
                <Button variant="ghost" size="sm" onClick={() => setShowAIAnalysis(false)} className="text-amber-400 hover:text-amber-600"><X className="w-4 h-4" /></Button>
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
}
