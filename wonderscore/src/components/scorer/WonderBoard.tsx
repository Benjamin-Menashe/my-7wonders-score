"use client";
import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ChevronDown, ChevronUp, X, Sun, Moon, Minus, Plus, Crown } from "lucide-react";
import { WonderBoard as WonderBoardType, WonderSide, ScoreCategory } from "@/types/game";
import { calculateTotalScore } from "@/utils/scoreCalculator";
import { scoreCategories } from "./ScoreCategories";
import { CategoryDetails } from "./CategoryDetails";

interface WonderBoardProps {
  board: WonderBoardType;
  playerName: string;
  wonderSide: WonderSide;
  scores: Record<ScoreCategory, number>;
  onNameChange: (name: string) => void;
  onSideChange: (side: WonderSide) => void;
  onScoreChange: (category: ScoreCategory, value: number) => void;
  onBoardChange?: (board: WonderBoardType) => void;
  onRemove: () => void;
  onToggleWinner?: () => void;
  isWinner?: boolean;
  isEmpty: boolean;
  forceExpanded?: boolean;
  availableBoards?: WonderBoardType[];
  showBoardSelector?: boolean;
  isUnassigned?: boolean;
  readonlyName?: boolean;
  hideSideToggle?: boolean;
  hideRemoveButton?: boolean;
}

interface CoinTokens { one: number; three: number; six: number; }
interface MilitaryTokens { minusOne: number; one: number; three: number; five: number; }
interface DebtTokens { one: number; two: number; three: number; five: number; }
interface ScienceSymbols { gear: number; tablet: number; compass: number; }
interface CultureCard { id: string; score: number; name?: string; isPredefined?: boolean; }
interface CommerceCard { id: string; name: string; score: number; description: string; step: number; }
interface GuildsCard { id: string; name: string; score: number; description: string; step: number; maxScore?: number; }
interface CityCard { id: string; name: string; score: number; description?: string; isVariable: boolean; step?: number; }

const wonderInfo: Record<WonderBoardType, { name: string }> = {
  alexandria: { name: "Alexandria" },
  babylon: { name: "Babylon" },
  ephesus: { name: "Ephesos" },
  giza: { name: "Gizah" },
  halicarnassus: { name: "Halikarnassos" },
  olympia: { name: "Olympia" },
  rhodes: { name: "Rhodos" },
  byzantium: { name: "Byzantium" },
  petra: { name: "Petra" },
  greatwall: { name: "Great Wall" },
  carthage: { name: "Carthage" },
  ur: { name: "Ur" },
  unassigned: { name: "Board" },
};

const ALL_BOARDS: WonderBoardType[] = [
  "alexandria", "babylon", "byzantium", "carthage", "ephesus", "giza",
  "greatwall", "halicarnassus", "olympia", "petra", "rhodes", "ur",
];

// Crown SVG icon — outline when not winner, solid gold when winner
function CrownIcon({ filled }: { filled: boolean }) {
  return (
    <Crown 
      className={`w-5 h-5 transition-colors ${filled ? "text-[#F59E0B] fill-[#F59E0B] drop-shadow-md" : "text-current opacity-70"}`} 
      strokeWidth={filled ? 1.5 : 2} 
    />
  );
}

const WonderBoard: React.FC<WonderBoardProps> = ({
  board, playerName, wonderSide, scores,
  onNameChange, onSideChange, onScoreChange, onBoardChange, onRemove,
  onToggleWinner, isWinner = false,
  isEmpty, forceExpanded = false, availableBoards = [], showBoardSelector = false,
  isUnassigned = false, readonlyName = false, hideSideToggle = false, hideRemoveButton = false,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Record<ScoreCategory, boolean>>({
    wonder: false, wealth: false, military: false, culture: false, commerce: false,
    science: false, guilds: false, debt: false, city: false, projects: false,
  });
  const [isEditingName, setIsEditingName] = useState(false);
  const [coinTokens, setCoinTokens] = useState<CoinTokens>({ one: 0, three: 0, six: 0 });
  const [militaryTokens, setMilitaryTokens] = useState<MilitaryTokens>({ minusOne: 0, one: 0, three: 0, five: 0 });
  const [debtTokens, setDebtTokens] = useState<DebtTokens>({ one: 0, two: 0, three: 0, five: 0 });
  const [scienceSymbols, setScienceSymbols] = useState<ScienceSymbols>({ gear: 0, tablet: 0, compass: 0 });
  const [cultureCards, setCultureCards] = useState<CultureCard[]>([]);
  const [commerceCards, setCommerceCards] = useState<CommerceCard[]>([]);
  const [guildsCards, setGuildsCards] = useState<GuildsCard[]>([]);
  const [cityCards, setCityCards] = useState<CityCard[]>([]);
  const [projectsCards, setProjectsCards] = useState<{ id: string; name: string; score: number; description: string; step: number; }[]>([]);
  const [boardStages, setBoardStages] = useState<any[]>([]);

  const totalScore = calculateTotalScore(scores);
  const wonder = wonderInfo[board];
  const isActuallyUnassigned = board === "unassigned";

  // Board selector needs all boards (repeats allowed)
  const boardOptions = availableBoards.length > 0 ? availableBoards : ALL_BOARDS;

  useEffect(() => {
    if (forceExpanded !== undefined) {
      setIsExpanded(forceExpanded);
      if (forceExpanded) setExpandedCategories({ wonder: false, wealth: false, military: false, culture: false, commerce: false, science: false, guilds: false, debt: false, city: false, projects: false });
    }
  }, [forceExpanded]);

  useEffect(() => {
    if (board === "unassigned") setExpandedCategories({ wonder: false, wealth: false, military: false, culture: false, commerce: false, science: false, guilds: false, debt: false, city: false, projects: false });
  }, [board]);

  const handleScoreChange = (category: ScoreCategory, value: string) => {
    onScoreChange(category, value === "" ? 0 : parseInt(value) || 0);
  };

  const adjustScore = (category: ScoreCategory, delta: number) => {
    const current = scores[category] || 0;
    const newScore = current + delta;
    if (category === "debt" && newScore > 0) return;
    if (category !== "military" && category !== "debt" && category !== "city" && newScore < 0) return;
    onScoreChange(category, newScore);
  };

  const toggleCategory = (category: ScoreCategory) => {
    setExpandedCategories((prev) => ({ ...prev, [category]: !prev[category] }));
  };

  const headerColors = wonderSide === "day"
    ? "bg-gradient-to-r from-sky-50 via-blue-100 to-sky-100"
    : "bg-gradient-to-r from-slate-700 via-slate-800 to-slate-900";
  const textColors = wonderSide === "day" ? "text-slate-800" : "text-white";
  const playerNameTextColor = wonderSide === "day" ? "text-slate-800" : "text-white";

  return (
    <Card className="shadow-lg rounded-xl overflow-hidden border-0">
      {/* Header */}
      <div className={`p-3 ${headerColors} ${textColors}`}>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 flex-1 min-w-0">
            {/* Side toggle */}
            {!hideSideToggle && (
              <Button variant="ghost" size="sm" onClick={() => onSideChange(wonderSide === "day" ? "night" : "day")}
                className={`${textColors} hover:bg-black/10 p-1 h-auto flex-shrink-0`}>
                {wonderSide === "day" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" color="white" />}
              </Button>
            )}
            {hideSideToggle && (
              <div className="p-1 flex-shrink-0">
                {wonderSide === "day" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4 text-white" />}
              </div>
            )}

            {/* Board selector — always shown, all boards available (repeats OK) */}
            {onBoardChange ? (
              <Select value={isActuallyUnassigned ? "" : board} onValueChange={(v) => onBoardChange(v as WonderBoardType)}>
                <SelectTrigger className={`bg-transparent border-0 shadow-none px-1 h-7 text-xs font-bold min-w-0 flex-1 max-w-[130px] [&>svg]:hidden ${wonderSide === "day" ? "text-slate-800 hover:bg-black/5" : "text-white hover:bg-white/10"}`}>
                  <SelectValue placeholder="Board" />
                </SelectTrigger>
                <SelectContent>
                  {ALL_BOARDS.map((b) => (
                    <SelectItem key={b} value={b}>{wonderInfo[b].name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            ) : (
              <div className="font-bold text-xs min-w-0 text-left mr-1 flex items-center gap-1">
                {wonderSide === "day" ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
                {wonder.name}
              </div>
            )}

            {/* Player name */}
            <div className="flex-1 min-w-0 flex justify-end">
              {readonlyName ? (
                <div className={`rounded px-1 py-1 text-sm font-bold min-h-[28px] flex items-center w-20 sm:w-32 justify-end ${playerNameTextColor}`}>
                  <span className="truncate text-right w-full">{playerName || "—"}</span>
                </div>
              ) : isEditingName ? (
                <form onSubmit={(e) => { e.preventDefault(); setIsEditingName(false); }}>
                  <Input value={playerName} onChange={(e) => onNameChange(e.target.value)} placeholder="Player name"
                    className={`bg-transparent shadow-none border-0 h-7 text-sm font-bold text-right w-24 sm:w-32 px-1 focus-visible:ring-0 ${playerNameTextColor}`}
                    autoFocus onBlur={() => setIsEditingName(false)}
                    onFocus={(e) => {
                      if (playerName.toLowerCase() === "guest") {
                        onNameChange("");
                      }
                    }}
                    onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }} />
                </form>
              ) : (
                <div onClick={() => setIsEditingName(true)}
                  className={`bg-transparent border-0 rounded px-1 py-1 text-sm font-bold cursor-pointer transition-colors min-h-[28px] flex items-center w-24 sm:w-32 justify-end ${playerNameTextColor} ${wonderSide === "day" ? "hover:bg-black/5" : "hover:bg-white/10"}`}>
                  <span className="truncate text-right w-full">{playerName || "Add name"}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right controls: crown winner, expand, score, remove */}
          <div className="flex items-center gap-1 flex-shrink-0">
            <Button variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}
              className={`${textColors} hover:bg-black/10 p-1 h-auto`}>
              {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
            <div className="font-bold text-lg min-w-[2rem] text-center mr-1">{totalScore}</div>
            {onToggleWinner && (
              <button
                onClick={onToggleWinner}
                title={isWinner ? "Remove win" : "Mark as winner"}
                className={`p-1 h-auto rounded transition-all hover:scale-110 ${isWinner ? "drop-shadow-lg" : "hover:opacity-100"}`}
              >
                <CrownIcon filled={isWinner} />
              </button>
            )}
            {!hideRemoveButton && (
              <Button variant="ghost" size="sm" onClick={onRemove} className={`${textColors} hover:bg-red-500/50 p-0.5 h-auto`}>
                <X className="w-3 h-3" />
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Expanded categories */}
      {isExpanded && (
        <CardContent className="p-4 bg-white">
          <div className="space-y-2">
            {scoreCategories.map((category) => (
              <div key={category.key} className="rounded-lg overflow-hidden">
                <div className={`flex items-center justify-between p-3 ${category.bgColor} cursor-pointer hover:opacity-90`}
                  onClick={() => toggleCategory(category.key)}>
                  <div className={`flex items-center gap-2 font-medium ${category.key === "city" || category.key === "debt" ? "text-white" : "text-black"}`}>
                    <span>{category.icon}</span>
                    {category.name}
                  </div>
                  <div className="flex items-center gap-1">
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); adjustScore(category.key, -1); }}
                      className={`p-1 h-6 w-6 hover:bg-black/10 ${category.key === "city" || category.key === "debt" ? "text-white hover:bg-white/20" : ""}`}>
                      <Minus className="w-3 h-3" />
                    </Button>
                    <Input type="number" value={scores[category.key] || ""}
                      onChange={(e) => handleScoreChange(category.key, e.target.value)}
                      onKeyDown={(e) => { if (e.key === "Enter") e.currentTarget.blur(); }}
                      onBlur={(e) => { if (category.key === "debt") { const val = parseInt(e.target.value) || 0; if (val > 0) onScoreChange(category.key, -val); } }}
                      placeholder="0" onClick={(e) => e.stopPropagation()}
                      className={`w-12 text-center h-6 text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none ${category.key === "city" || category.key === "debt" ? "bg-white text-black" : ""}`} />
                    <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); adjustScore(category.key, 1); }}
                      className={`p-1 h-6 w-6 hover:bg-black/10 ${category.key === "city" || category.key === "debt" ? "text-white hover:bg-white/20" : ""}`}>
                      <Plus className="w-3 h-3" />
                    </Button>
                    <Button variant="ghost" size="sm" className={`p-1 h-auto ml-1 ${category.key === "city" || category.key === "debt" ? "text-white hover:bg-white/20" : ""}`}>
                      {expandedCategories[category.key] ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                    </Button>
                  </div>
                </div>
                {expandedCategories[category.key] && (
                  <CategoryDetails
                    category={category.key}
                    onScoreChange={(s) => handleScoreChange(category.key, s.toString())}
                    coinTokens={coinTokens} onCoinTokensChange={setCoinTokens}
                    militaryTokens={militaryTokens} onMilitaryTokensChange={setMilitaryTokens}
                    scienceSymbols={scienceSymbols} onScienceSymbolsChange={setScienceSymbols}
                    cultureCards={cultureCards} onCultureCardsChange={setCultureCards}
                    commerceCards={commerceCards} onCommerceCardsChange={setCommerceCards}
                    guildsCards={guildsCards} onGuildsCardsChange={setGuildsCards}
                    cityCards={cityCards} onCityCardsChange={setCityCards}
                    projectsCards={projectsCards} onProjectsCardsChange={setProjectsCards}
                    debtTokens={debtTokens} onDebtTokensChange={setDebtTokens}
                    wonderBoard={board} wonderSide={wonderSide}
                    boardStages={boardStages} onBoardStagesChange={setBoardStages}
                  />
                )}
              </div>
            ))}
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default WonderBoard;
