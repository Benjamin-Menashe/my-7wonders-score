"use client";
import React, { useState, useCallback, useEffect } from "react";
import { useLocalStorage } from "@/hooks/useLocalStorage";
import { WonderBoard as WonderBoardType, WonderSide, ScoreCategory } from "@/types/game";
import { createDefaultScores, calculateTotalScore } from "@/utils/scoreCalculator";
import WonderBoard from "@/components/scorer/WonderBoard";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Plus, Save, RefreshCcw, ChevronDown, X } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BoardState {
  id: string;
  board: WonderBoardType;
  side: WonderSide;
  playerName: string;
  scores: Record<ScoreCategory, number>;
  isWinner: boolean;
}

function createBoard(id: string): BoardState {
  return {
    id,
    board: "unassigned" as WonderBoardType,
    side: "day",
    playerName: "",
    scores: createDefaultScores(),
    isWinner: false,
  };
}

/** Persisted state shape — includes savedGameId so it survives navigation */
interface FreeplayPersistedState {
  boards: BoardState[];
  savedGameId: string | null;
}

interface FreeplayTabProps {
  isGuest: boolean;
  userId?: string;
  storageKey?: string;
  defaultPlayerName?: string;
}

export default function FreeplayTab({ isGuest, userId, storageKey, defaultPlayerName = "" }: FreeplayTabProps) {
  // Namespace the localStorage key per user to prevent cross-user collisions
  const lsKey = storageKey || `freeplay-${userId || "default"}`;
  const [persisted, setPersisted] = useLocalStorage<FreeplayPersistedState>(lsKey, {
    boards: [{ ...createBoard("main"), playerName: defaultPlayerName }],
    savedGameId: null,
  });

  const boards = persisted.boards;
  const savedGameId = persisted.savedGameId;

  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    if (defaultPlayerName) {
      setPersisted((prev) => ({
        ...prev,
        boards: prev.boards.map(b => b.id === "main" ? { ...b, playerName: defaultPlayerName } : b),
      }));
    }
  }, [defaultPlayerName]);

  const setBoards = useCallback((updater: (prev: BoardState[]) => BoardState[]) => {
    setPersisted((prev) => ({ ...prev, boards: updater(prev.boards) }));
  }, [setPersisted]);

  const updateBoard = useCallback((id: string, updates: Partial<BoardState>) => {
    setSaved(false);
    setBoards((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
  }, [setBoards]);

  const updateScore = useCallback((id: string, category: ScoreCategory, value: number) => {
    setSaved(false);
    setBoards((prev) => prev.map((b) => b.id === id ? { ...b, scores: { ...b.scores, [category]: value } } : b));
  }, [setBoards]);

  const addBoard = () => {
    const newId = `board-${Date.now()}`;
    setBoards((prev) => [...prev, createBoard(newId)]);
  };

  const removeBoard = (id: string) => {
    setBoards((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((b) => b.id !== id);
    });
  };

  const toggleWinner = (id: string) => {
    setSaved(false);
    // Toggle: if already winner, deselect. Otherwise select only this one.
    setBoards((prev) => prev.map((b) => ({ ...b, isWinner: b.id === id ? !b.isWinner : false })));
  };

  const saveGame = async () => {
    const hasPoints = boards.some((b) => calculateTotalScore(b.scores) > 0 || Object.values(b.scores).some((v) => v !== 0));
    if (!hasPoints) {
      toast({ title: "Nothing to save", description: "Score at least one point first.", duration: 1000 });
      return;
    }
    setSaving(true);
    try {
      const payload = {
        gameType: "freeplay",
        players: boards.map((b, idx) => ({
          playerName: b.playerName?.trim() || (b.id === "main" ? (defaultPlayerName || "Player 1") : `Player ${idx + 1}`),
          wonderBoard: b.board === "unassigned" ? "" : b.board,
          wonderSide: b.side,
          isWinner: b.isWinner,
          totalScore: calculateTotalScore(b.scores),
          scores: b.scores,
        })),
      };

      const isUpdate = savedGameId !== null;
      let res = await fetch(
        isUpdate ? `/api/games/${savedGameId}` : "/api/games",
        {
          method: isUpdate ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      // If PUT fails (e.g. game deleted or ID changed), fall back to creating a new game
      if (!res.ok && isUpdate) {
        res = await fetch("/api/games", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      }

      if (res.ok) {
        const data = await res.json();
        setPersisted((prev) => ({ ...prev, savedGameId: data.game.id }));
        setSaved(true);
        toast({
          title: "Boards saved! ✅",
          duration: 1000,
        });
      } else {
        const errData = await res.json().catch(() => null);
        throw new Error(errData?.error || "Save failed");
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
    setPersisted({
      boards: [{ ...createBoard("main"), playerName: defaultPlayerName }],
      savedGameId: null,
    });
    setSaved(false);
  };

  const resetScores = () => {
    setResetKey((k) => k + 1);
    setPersisted((prev) => ({
      ...prev,
      boards: prev.boards.map((b) => ({ ...b, scores: createDefaultScores(), isWinner: false })),
      savedGameId: null,
    }));
    setSaved(false);
  };

  return (
    <div className="space-y-4">
      {/* Action Bar */}
      <div className="flex items-center justify-end gap-2 flex-wrap">
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={addBoard}>
            <Plus className="w-4 h-4 mr-1" /> Add Board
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
      </div>

      {/* Boards */}
      <div className="space-y-3">
        {boards.map((b) => (
          <div key={b.id} className="flex items-start gap-1 sm:gap-2">
            <Button variant="ghost" size="sm" onClick={() => removeBoard(b.id)} className="mt-2 h-6 w-6 p-0 flex-shrink-0 text-red-500 hover:bg-red-100 hover:text-red-700">
              <X className="w-3 h-3" />
            </Button>
            <div className="flex-1 min-w-0">
              <WonderBoard
                board={b.board}
                playerName={b.playerName}
                wonderSide={b.side}
                scores={b.scores}
                onNameChange={(name) => updateBoard(b.id, { playerName: name })}
                onSideChange={(side) => updateBoard(b.id, { side })}
                onScoreChange={(category, value) => updateScore(b.id, category, value)}
                onBoardChange={(board) => updateBoard(b.id, { board })}
                onRemove={() => removeBoard(b.id)}
                onToggleWinner={() => toggleWinner(b.id)}
                isWinner={b.id ? b.isWinner : false}
                resetKey={resetKey}
                showBoardSelector
                hideRemoveButton
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
