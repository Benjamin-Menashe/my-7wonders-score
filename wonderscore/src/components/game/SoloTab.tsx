"use client";
import React, { useState, useCallback } from "react";
import { WonderBoard as WonderBoardType, WonderSide, ScoreCategory } from "@/types/game";
import { createDefaultScores, calculateTotalScore } from "@/utils/scoreCalculator";
import WonderBoard from "@/components/scorer/WonderBoard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Plus, Trophy, Save, RefreshCcw } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface BoardState {
  id: string;
  board: WonderBoardType;
  side: WonderSide;
  playerName: string;
  scores: Record<ScoreCategory, number>;
  isWinner: boolean;
}

const ALL_BOARDS: WonderBoardType[] = [
  "alexandria", "babylon", "byzantium", "carthage", "ephesus", "giza",
  "greatwall", "halicarnassus", "olympia", "petra", "rhodes", "ur",
];

const BOARD_LABELS: Record<WonderBoardType, string> = {
  alexandria: "Alexandria", babylon: "Babylon", ephesus: "Ephesos", giza: "Gizah",
  halicarnassus: "Halikarnassos", olympia: "Olympia", rhodes: "Rhodos",
  byzantium: "Byzantium", petra: "Petra", greatwall: "Great Wall", carthage: "Carthage", ur: "Ur", unassigned: "—",
};

function createBoard(id: string, board: WonderBoardType = "alexandria", side: WonderSide = "day", name = ""): BoardState {
  return { id, board, side, playerName: name, scores: createDefaultScores(), isWinner: false };
}

interface SoloTabProps {
  isGuest: boolean;
  userId?: string;
}

export default function SoloTab({ isGuest, userId }: SoloTabProps) {
  const [boards, setBoards] = useState<BoardState[]>([createBoard("main", "alexandria", "day", "")]);
  const [saved, setSaved] = useState(false);
  const [saving, setSaving] = useState(false);
  const { toast } = useToast();

  const usedBoards = boards.map((b) => b.board).filter((b) => b !== "unassigned") as WonderBoardType[];
  const availableBoards = ALL_BOARDS.filter((b) => !usedBoards.includes(b));

  const updateBoard = useCallback((id: string, updates: Partial<BoardState>) => {
    setSaved(false);
    setBoards((prev) => prev.map((b) => (b.id === id ? { ...b, ...updates } : b)));
  }, []);

  const updateScore = useCallback((id: string, category: ScoreCategory, value: number) => {
    setSaved(false);
    setBoards((prev) => prev.map((b) => b.id === id ? { ...b, scores: { ...b.scores, [category]: value } } : b));
  }, []);

  const addGuestBoard = () => {
    const newId = `guest-${Date.now()}`;
    const nextBoard = availableBoards[0] || "unassigned" as WonderBoardType;
    setBoards((prev) => [...prev, createBoard(newId, nextBoard, "day", "")]);
  };

  const removeBoard = (id: string) => {
    setBoards((prev) => {
      if (prev.length <= 1) return prev;
      return prev.filter((b) => b.id !== id);
    });
  };

  const toggleWinner = (id: string) => {
    setBoards((prev) => prev.map((b) => ({ ...b, isWinner: b.id === id ? !b.isWinner : false })));
  };

  const saveGame = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/games", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          gameType: "solo",
          players: boards.map((b) => ({
            playerName: b.playerName || `Player (${BOARD_LABELS[b.board]})`,
            wonderBoard: b.board,
            wonderSide: b.side,
            isWinner: b.isWinner,
            totalScore: calculateTotalScore(b.scores),
            scores: b.scores,
          })),
        }),
      });
      if (res.ok) {
        setSaved(true);
        toast({ title: "Game saved! ✅", description: "Your game has been recorded." });
      } else {
        throw new Error("Save failed");
      }
    } catch {
      toast({ title: "Save failed", description: "Could not save the game.", variant: "destructive" });
    } finally {
      setSaving(false);
    }
  };

  const resetGame = () => {
    setBoards([createBoard("main", "alexandria", "day", "")]);
    setSaved(false);
  };

  const sortedBoards = [...boards].sort((a, b) => calculateTotalScore(b.scores) - calculateTotalScore(a.scores));
  const topScore = sortedBoards.length > 0 ? calculateTotalScore(sortedBoards[0].scores) : 0;

  return (
    <div className="space-y-4">
      {/* Action Bar */}
      <div className="flex items-center justify-between gap-2 flex-wrap">
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="text-sm">
            {boards.length} player{boards.length !== 1 ? "s" : ""}
          </Badge>
          {topScore > 0 && (
            <Badge className="bg-amber-600 text-white text-sm">
              <Trophy className="w-3 h-3 mr-1" /> Top: {topScore}
            </Badge>
          )}
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          <Button variant="outline" size="sm" onClick={addGuestBoard} disabled={availableBoards.length === 0}>
            <Plus className="w-4 h-4 mr-1" /> Add Player
          </Button>
          <Button variant="outline" size="sm" onClick={resetGame}>
            <RefreshCcw className="w-4 h-4 mr-1" /> Reset
          </Button>
          <Button size="sm" onClick={saveGame} disabled={saving || saved} className="bg-green-700 hover:bg-green-800 text-white">
            <Save className="w-4 h-4 mr-1" />
            {saved ? "Saved!" : saving ? "Saving…" : "Save"}
          </Button>
        </div>
      </div>

      {/* Winner Declaration */}
      {boards.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {boards.map((b) => (
            <button key={b.id} onClick={() => toggleWinner(b.id)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1 ${b.isWinner ? "bg-yellow-400 text-yellow-900 shadow-md ring-2 ring-yellow-500" : "bg-gray-100 text-gray-600 hover:bg-yellow-100"}`}>
              {b.isWinner && <Trophy className="w-3 h-3" />}
              {b.playerName || BOARD_LABELS[b.board]} {b.isWinner ? "🏆 Won!" : ""}
            </button>
          ))}
        </div>
      )}

      {/* Boards */}
      <div className="space-y-3">
        {boards.map((b) => (
          <WonderBoard key={b.id}
            board={b.board} playerName={b.playerName} wonderSide={b.side} scores={b.scores}
            onNameChange={(name) => updateBoard(b.id, { playerName: name })}
            onSideChange={(side) => updateBoard(b.id, { side })}
            onScoreChange={(category, value) => updateScore(b.id, category, value)}
            onBoardChange={(board) => updateBoard(b.id, { board })}
            onRemove={() => removeBoard(b.id)}
            isEmpty={false}
            showBoardSelector={b.id !== "main"}
            availableBoards={[b.board, ...availableBoards].filter((x) => x !== "unassigned") as WonderBoardType[]}
          />
        ))}
      </div>
    </div>
  );
}
