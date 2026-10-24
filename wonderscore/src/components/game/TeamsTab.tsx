"use client";
import React, { useState, useEffect } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { WonderBoard as WonderBoardType, WonderSide, ScoreCategory } from "@/types/game";
import { createDefaultScores, calculateTotalScore } from "@/utils/scoreCalculator";
import WonderBoard from "@/components/scorer/WonderBoard";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Save, RefreshCcw, Sun, MoonStar, ChevronDown, Share2, Users } from "lucide-react";
import { BOARD_LABELS } from "@/data/boards";
import { useToast } from "@/hooks/use-toast";

interface TeamMemberEntry {
  board: WonderBoardType;
  wonderSide: WonderSide;
  playerName: string;
  scores: Record<ScoreCategory, number>;
  isWinner: boolean;
}

interface TeamsState {
  teamName: string;
  member1: TeamMemberEntry;
  member2: TeamMemberEntry;
  savedGameId: string | null;
}

function createDefaultMember(name: string, defaultBoard: WonderBoardType = "unassigned", side: WonderSide = "day"): TeamMemberEntry {
  return {
    board: defaultBoard,
    wonderSide: side,
    playerName: name,
    scores: createDefaultScores(),
    isWinner: false,
  };
}

function createDefaultTeamsState(defaultName: string = ""): TeamsState {
  return {
    teamName: "",
    member1: createDefaultMember(defaultName || "Player 1", "unassigned", "day"),
    member2: createDefaultMember("Player 2", "unassigned", "day"),
    savedGameId: null,
  };
}

interface TeamsTabProps {
  isGuest: boolean;
  userId?: string;
  storageKey?: string;
  defaultPlayerName?: string;
}

export default function TeamsTab({ isGuest, userId, storageKey, defaultPlayerName = "" }: TeamsTabProps) {
  const lsKey = storageKey || `teams-${userId || "default"}`;
  const [state, setState] = useLocalStorage<TeamsState>(lsKey, createDefaultTeamsState(defaultPlayerName));
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const { toast } = useToast();

  useEffect(() => {
    if (defaultPlayerName && (!state.member1.playerName || state.member1.playerName === "Player 1")) {
      setState((prev) => ({
        ...prev,
        member1: { ...prev.member1, playerName: defaultPlayerName },
      }));
    }
  }, [defaultPlayerName]);

  const m1Total = calculateTotalScore(state.member1.scores);
  const m2Total = calculateTotalScore(state.member2.scores);
  const combined = m1Total + m2Total;

  const updateMember1Score = (category: ScoreCategory, value: number) => {
    setSaved(false);
    setState((prev) => ({
      ...prev,
      member1: {
        ...prev.member1,
        scores: { ...prev.member1.scores, [category]: value },
      },
    }));
  };

  const updateMember2Score = (category: ScoreCategory, value: number) => {
    setSaved(false);
    setState((prev) => ({
      ...prev,
      member2: {
        ...prev.member2,
        scores: { ...prev.member2.scores, [category]: value },
      },
    }));
  };

  const toggleTeamWinner = () => {
    setSaved(false);
    setState((prev) => {
      const nextWinner = !(prev.member1.isWinner && prev.member2.isWinner);
      return {
        ...prev,
        member1: { ...prev.member1, isWinner: nextWinner },
        member2: { ...prev.member2, isWinner: nextWinner },
      };
    });
  };

  const handleSideChange = (side: WonderSide) => {
    setSaved(false);
    setState((prev) => ({
      ...prev,
      member1: { ...prev.member1, wonderSide: side },
      member2: { ...prev.member2, wonderSide: side },
    }));
  };

  const saveGame = async () => {
    const hasPoints = m1Total > 0 || m2Total > 0 ||
      Object.values(state.member1.scores).some((v) => v !== 0) ||
      Object.values(state.member2.scores).some((v) => v !== 0);

    if (!hasPoints) {
      toast({ title: "Nothing to save", description: "Score at least one point first.", duration: 1000 });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        gameType: "teams",
        players: [
          {
            playerName: state.member1.playerName?.trim() || defaultPlayerName || "Player 1",
            wonderBoard: state.member1.board === "unassigned" ? "" : state.member1.board,
            wonderSide: state.member1.wonderSide,
            isWinner: state.member1.isWinner,
            totalScore: m1Total,
            scores: state.member1.scores,
          },
          {
            playerName: state.member2.playerName?.trim() || "Player 2",
            wonderBoard: state.member2.board === "unassigned" ? "" : state.member2.board,
            wonderSide: state.member2.wonderSide,
            isWinner: state.member2.isWinner,
            totalScore: m2Total,
            scores: state.member2.scores,
          },
        ],
      };

      const isUpdate = state.savedGameId !== null;
      let res = await fetch(
        isUpdate ? `/api/games/${state.savedGameId}` : "/api/games",
        {
          method: isUpdate ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      // If PUT fails (e.g. game deleted or ID invalid), fall back to creating a new game
      if (!res.ok && isUpdate) {
        res = await fetch("/api/games", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (res.ok) {
        const data = await res.json();
        setState((prev) => ({ ...prev, savedGameId: data.game.id }));
        setSaved(true);
        toast({ title: "Team game saved! ✅", duration: 1000 });
      } else {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.error || "Save failed");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not save the team game.";
      toast({ title: "Save failed", description: msg, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const resetGame = () => {
    setResetKey((k) => k + 1);
    setState(createDefaultTeamsState(defaultPlayerName));
    setSaved(false);
  };

  const resetScores = () => {
    setResetKey((k) => k + 1);
    setState((prev) => ({
      ...prev,
      member1: { ...prev.member1, scores: createDefaultScores(), isWinner: false },
      member2: { ...prev.member2, scores: createDefaultScores(), isWinner: false },
      savedGameId: null,
    }));
    setSaved(false);
  };

  const shareSummary = async () => {
    const b1Str = state.member1.board !== "unassigned" ? BOARD_LABELS[state.member1.board] : "—";
    const b2Str = state.member2.board !== "unassigned" ? BOARD_LABELS[state.member2.board] : "—";
    const p1Name = state.member1.playerName || "Player 1";
    const p2Name = state.member2.playerName || "Player 2";
    const teamHeader = state.teamName?.trim() ? `👥 Team: ${state.teamName.trim()}\n` : "";
    const text = `🏛️ 7 Wonders Team Score\n${teamHeader}━━━━━━━━━━━━━━━━━━━\n👤 ${p1Name} (${b1Str} - ${state.member1.wonderSide}): ${m1Total} pts\n👤 ${p2Name} (${b2Str} - ${state.member2.wonderSide}): ${m2Total} pts\n🏆 Cumulative Team Score: ${combined} pts\n━━━━━━━━━━━━━━━━━━━\nScore your game: ${window.location.origin}`;
    
    try {
      await navigator.clipboard.writeText(text);
      toast({ title: "Copied! 📋", description: "Team score summary copied to clipboard.", duration: 1000 });
    } catch {
      toast({ title: "Failed to copy", description: "Please try again.", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      {/* Controls Bar */}
      <div className="flex items-center justify-end gap-2 flex-wrap">
        <Button variant="outline" size="sm" onClick={shareSummary}>
          <Share2 className="w-4 h-4 sm:mr-1" />
          <span className="hidden sm:inline">Share</span>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm">
              <RefreshCcw className="w-4 h-4 mr-1" /> Reset <ChevronDown className="w-3 h-3 ml-1" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={resetScores} className="cursor-pointer">
              Reset Scores Only
            </DropdownMenuItem>
            <DropdownMenuItem onClick={resetGame} className="cursor-pointer text-red-600">
              Complete Reset
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
        <Button size="sm" onClick={saveGame} disabled={saving || saved} className="bg-green-700 hover:bg-green-800 text-white">
          <Save className="w-4 h-4 mr-1" />
          {saved ? "Saved!" : "Save"}
        </Button>
      </div>

      {/* Cumulative Team Score Banner with Optional Team Name Window */}
      <div className="bg-[#EAEAEA] rounded-lg p-2.5 text-slate-800 shadow-sm border border-stone-300/60 max-w-md mx-auto flex items-center justify-between gap-3 px-4">
        {/* Optional Team Name Window next to score */}
        <div className="flex flex-col flex-1 min-w-0 max-w-[150px] sm:max-w-[170px]">
          <span className="text-[9px] font-black opacity-45 uppercase tracking-wider leading-none mb-1">
            Team Name (Optional)
          </span>
          <div className="flex items-center gap-1.5 bg-black/[0.04] hover:bg-black/[0.07] focus-within:bg-black/[0.07] focus-within:ring-1 focus-within:ring-stone-400/60 border border-stone-300/80 rounded-md px-2 py-1 transition-all">
            <Users className="w-3.5 h-3.5 text-stone-600 shrink-0" />
            <input
              type="text"
              value={state.teamName}
              onChange={(e) => {
                setSaved(false);
                setState((p) => ({ ...p, teamName: e.target.value }));
              }}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.currentTarget.blur();
                }
              }}
              placeholder="Enter team name"
              className="text-xs font-bold text-slate-900 bg-transparent border-0 focus:outline-none w-full placeholder:text-stone-400 placeholder:font-normal"
            />
          </div>
        </div>

        {/* Big Cumulative Total Score */}
        <div className="flex flex-col items-center justify-center px-1">
          <span className="text-[9px] font-black opacity-40 uppercase tracking-widest leading-none">
            Total
          </span>
          <div className="text-3xl font-black tracking-tighter text-slate-900 leading-none mt-0.5">
            {combined}
          </div>
        </div>

        {/* Members Breakdown */}
        <div className="flex flex-col gap-1 text-[11px] font-bold min-w-[95px] items-end border-l border-stone-300/60 pl-3 shrink-0">
          <div className="flex items-center gap-1.5 leading-none">
            {state.member1.wonderSide === "day" ? (
              <Sun className="w-3 h-3 text-amber-500 shrink-0" />
            ) : (
              <MoonStar className="w-3 h-3 text-slate-700 shrink-0" />
            )}
            <span className="text-stone-600 truncate max-w-[55px] text-[10px]">
              {state.member1.playerName || "P1"}:
            </span>
            <span className="text-slate-900 font-black">{m1Total}</span>
          </div>
          <div className="flex items-center gap-1.5 leading-none">
            {state.member2.wonderSide === "day" ? (
              <Sun className="w-3 h-3 text-amber-500 shrink-0" />
            ) : (
              <MoonStar className="w-3 h-3 text-slate-700 shrink-0" />
            )}
            <span className="text-stone-600 truncate max-w-[55px] text-[10px]">
              {state.member2.playerName || "P2"}:
            </span>
            <span className="text-slate-900 font-black">{m2Total}</span>
          </div>
        </div>
      </div>

      {/* Team Member 1 Board */}
      <WonderBoard
        board={state.member1.board}
        playerName={state.member1.playerName || ""}
        wonderSide={state.member1.wonderSide}
        scores={state.member1.scores}
        onNameChange={(name) => {
          setSaved(false);
          setState((p) => ({
            ...p,
            member1: { ...p.member1, playerName: name },
          }));
        }}
        onSideChange={handleSideChange}
        onScoreChange={updateMember1Score}
        onBoardChange={(board) => {
          setSaved(false);
          setState((p) => ({
            ...p,
            member1: { ...p.member1, board },
          }));
        }}
        onRemove={() => {}}
        onToggleWinner={toggleTeamWinner}
        isWinner={state.member1.isWinner}
        resetKey={resetKey}
        hideSideToggle={false}
        hideRemoveButton
        showBoardSelector
      />

      {/* Team Member 2 Board */}
      <WonderBoard
        board={state.member2.board}
        playerName={state.member2.playerName || ""}
        wonderSide={state.member2.wonderSide}
        scores={state.member2.scores}
        onNameChange={(name) => {
          setSaved(false);
          setState((p) => ({
            ...p,
            member2: { ...p.member2, playerName: name },
          }));
        }}
        onSideChange={handleSideChange}
        onScoreChange={updateMember2Score}
        onBoardChange={(board) => {
          setSaved(false);
          setState((p) => ({
            ...p,
            member2: { ...p.member2, board },
          }));
        }}
        onRemove={() => {}}
        onToggleWinner={toggleTeamWinner}
        isWinner={state.member2.isWinner}
        resetKey={resetKey}
        hideSideToggle={false}
        hideRemoveButton
        showBoardSelector
      />
    </div>
  );
}
