"use client";
import React, { useState, useEffect } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { WonderBoard as WonderBoardType, WonderSide, ScoreCategory } from "@/types/game";
import { createDefaultScores, calculateTotalScore } from "@/utils/scoreCalculator";
import WonderBoard from "@/components/scorer/WonderBoard";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Save, RefreshCcw, Sun, MoonStar, ChevronDown, Share2 } from "lucide-react";
import { ALL_BOARDS, BOARD_LABELS } from "@/data/boards";
import { useToast } from "@/hooks/use-toast";

interface BoardEntry {
  scores: Record<ScoreCategory, number>;
  isWinner: boolean;
}

/** Persisted state — includes saved game IDs so they survive navigation */
interface DayNightState {
  board: WonderBoardType;
  playerName: string;
  day: BoardEntry;
  night: BoardEntry;
  savedDayGameId: string | null;
  savedNightGameId: string | null;
}

function createDN(): DayNightState {
  return {
    board: "unassigned" as WonderBoardType,
    playerName: "",
    day: { scores: createDefaultScores(), isWinner: false },
    night: { scores: createDefaultScores(), isWinner: false },
    savedDayGameId: null,
    savedNightGameId: null,
  };
}

interface DayNightTabProps {
  isGuest: boolean;
  userId?: string;
  storageKey?: string;
  defaultPlayerName?: string;
}

export default function DayNightTab({ isGuest, userId, storageKey, defaultPlayerName = "" }: DayNightTabProps) {
  const lsKey = storageKey || `daynight-${userId || "default"}`;
  const [state, setState] = useLocalStorage<DayNightState>(lsKey, { ...createDN(), playerName: defaultPlayerName });
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (defaultPlayerName) {
      setState((prev) => ({ ...prev, playerName: defaultPlayerName }));
    }
  }, [defaultPlayerName]);

  const dayTotal = calculateTotalScore(state.day.scores);
  const nightTotal = calculateTotalScore(state.night.scores);
  const combined = dayTotal + nightTotal;

  const updateDayScore = (category: ScoreCategory, value: number) => {
    setSaved(false);
    setState((prev) => ({ ...prev, day: { ...prev.day, scores: { ...prev.day.scores, [category]: value } } }));
  };

  const updateNightScore = (category: ScoreCategory, value: number) => {
    setSaved(false);
    setState((prev) => ({ ...prev, night: { ...prev.night, scores: { ...prev.night.scores, [category]: value } } }));
  };

  const toggleDayWinner = () => {
    setSaved(false);
    setState((prev) => ({ ...prev, day: { ...prev.day, isWinner: !prev.day.isWinner } }));
  };

  const toggleNightWinner = () => {
    setSaved(false);
    setState((prev) => ({ ...prev, night: { ...prev.night, isWinner: !prev.night.isWinner } }));
  };

  const saveGame = async () => {
    if (dayTotal === 0 && nightTotal === 0) {
      toast({ title: "Nothing to save", description: "Score at least one point first.", duration: 1000 });
      return;
    }
    setSaving(true);
    try {
      const boardValue = state.board === "unassigned" ? "" : state.board;
      const name = state.playerName?.trim() || defaultPlayerName || BOARD_LABELS[state.board] || "Player";
      let newDayId = state.savedDayGameId;
      let newNightId = state.savedNightGameId;
      let savedCount = 0;
      let lastError: string | null = null;

      // Save Day side
      if (dayTotal > 0) {
        const isUpdate = state.savedDayGameId !== null;
        let res = await fetch(
          isUpdate ? `/api/games/${state.savedDayGameId}` : "/api/games",
          {
            method: isUpdate ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              gameType: "day-night",
              players: [{
                playerName: name,
                wonderBoard: boardValue,
                wonderSide: "day",
                isWinner: state.day.isWinner,
                totalScore: dayTotal,
                scores: state.day.scores,
              }],
            }),
          }
        );

        if (!res.ok && isUpdate) {
          res = await fetch("/api/games", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              gameType: "day-night",
              players: [{
                playerName: name,
                wonderBoard: boardValue,
                wonderSide: "day",
                isWinner: state.day.isWinner,
                totalScore: dayTotal,
                scores: state.day.scores,
              }],
            }),
          });
        }

        if (res.ok) {
          const data = await res.json();
          newDayId = data.game.id;
          savedCount++;
        } else {
          const errData = await res.json().catch(() => null);
          lastError = errData?.error || "Failed to save Day side";
        }
      }

      // Save Night side
      if (nightTotal > 0) {
        const isUpdate = state.savedNightGameId !== null;
        let res = await fetch(
          isUpdate ? `/api/games/${state.savedNightGameId}` : "/api/games",
          {
            method: isUpdate ? "PUT" : "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              gameType: "day-night",
              players: [{
                playerName: name,
                wonderBoard: boardValue,
                wonderSide: "night",
                isWinner: state.night.isWinner,
                totalScore: nightTotal,
                scores: state.night.scores,
              }],
            }),
          }
        );

        if (!res.ok && isUpdate) {
          res = await fetch("/api/games", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              gameType: "day-night",
              players: [{
                playerName: name,
                wonderBoard: boardValue,
                wonderSide: "night",
                isWinner: state.night.isWinner,
                totalScore: nightTotal,
                scores: state.night.scores,
              }],
            }),
          });
        }

        if (res.ok) {
          const data = await res.json();
          newNightId = data.game.id;
          savedCount++;
        } else {
          const errData = await res.json().catch(() => null);
          lastError = errData?.error || "Failed to save Night side";
        }
      }

      if (savedCount > 0) {
        setState((prev) => ({ ...prev, savedDayGameId: newDayId, savedNightGameId: newNightId }));
        setSaved(true);
        toast({
          title: "Board saved! ✅",
          duration: 1000,
        });
      } else {
        throw new Error(lastError || "Could not save the game.");
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Could not save the game.";
      toast({ title: "Save failed", description: msg, variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const [resetKey, setResetKey] = useState(0);

  const resetGame = () => {
    setResetKey((k) => k + 1);
    setState({ ...createDN(), playerName: defaultPlayerName });
    setSaved(false);
  };

  const resetScores = () => {
    setResetKey((k) => k + 1);
    setState((prev) => ({
      ...prev,
      day: { ...prev.day, scores: createDefaultScores(), isWinner: false },
      night: { ...prev.night, scores: createDefaultScores(), isWinner: false },
      savedDayGameId: null,
      savedNightGameId: null,
    }));
    setSaved(false);
  };

  const shareSummary = async () => {
    const boardStr = state.board !== "unassigned" ? BOARD_LABELS[state.board] : "—";
    const text = `🏛️ 7 Wonders Day & Night Score\n🏛️ Board: ${boardStr}\n━━━━━━━━━━━━━━━━━━━\n☀️ Day Score: ${dayTotal} pts\n🌙 Night Score: ${nightTotal} pts\n🏆 Combined: ${combined} pts\n━━━━━━━━━━━━━━━━━━━\nScore your game: ${window.location.origin}`;
    
    try {
      await navigator.clipboard.writeText(text);
      toast({ title: "Copied! 📋", description: "Score summary copied to clipboard.", duration: 1000 });
    } catch (e) {
      toast({ title: "Failed to copy", description: "Please try again.", variant: "destructive" });
    }
  };

  return (
    <div className="space-y-4">
      {/* Controls */}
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

      {/* Combined Score Banner - Stone Style with Horizontal Layout */}
      <div className="bg-[#EAEAEA] rounded-lg p-2 text-slate-800 shadow-sm border border-stone-300/60 max-w-md mx-auto flex items-center justify-between px-4">
        <div className="text-[9px] font-black opacity-40 uppercase tracking-widest w-20 leading-none">Total<br />Score</div>
        <div className="text-3xl font-black tracking-tighter flex-1 text-center text-slate-900">{combined}</div>
        <div className="flex flex-col gap-0.5 text-[10px] font-black w-20 items-end border-l border-stone-300/50 pl-3">
          <span className="flex items-center gap-1 text-sky-600 leading-none"><Sun className="w-2.5 h-2.5" /> {dayTotal}</span>
          <span className="flex items-center gap-1 text-slate-700 leading-none"><MoonStar className="w-2.5 h-2.5" /> {nightTotal}</span>
        </div>
      </div>

      {/* Day Board */}
      <WonderBoard
        board={state.board}
        playerName={state.playerName || ""}
        wonderSide="day"
        scores={state.day.scores}
        onNameChange={(name) => { setSaved(false); setState((p) => ({ ...p, playerName: name })); }}
        onSideChange={() => {}}
        onScoreChange={updateDayScore}
        onBoardChange={(board) => { setSaved(false); setState((p) => ({ ...p, board })); }}
        onRemove={() => {}}
        onToggleWinner={toggleDayWinner}
        isWinner={state.day.isWinner}
        resetKey={resetKey}
        hideSideToggle
        hideRemoveButton
        showBoardSelector
      />

      {/* Night Board */}
      <WonderBoard
        board={state.board}
        playerName={state.playerName || ""}
        wonderSide="night"
        scores={state.night.scores}
        onNameChange={(name) => { setSaved(false); setState((p) => ({ ...p, playerName: name })); }}
        onSideChange={() => {}}
        onScoreChange={updateNightScore}
        onBoardChange={() => {}}
        onRemove={() => {}}
        onToggleWinner={toggleNightWinner}
        isWinner={state.night.isWinner}
        resetKey={resetKey}
        hideSideToggle
        hideRemoveButton
        readonlyName
        showBoardSelector={false}
      />
    </div>
  );
}
