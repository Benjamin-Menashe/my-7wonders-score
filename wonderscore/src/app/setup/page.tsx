"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { 
  Users, 
  Coins, 
  Layers, 
  CheckCircle2, 
  Circle, 
  RotateCcw, 
  ArrowRight, 
  SlidersHorizontal,
  BookOpen,
  Building2,
  Crown,
  Landmark
} from "lucide-react";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function SetupPage() {
  // Configuration State
  const [playerCount, setPlayerCount] = useState<number>(4);
  const [mode, setMode] = useState<"single" | "team">("single");
  
  // Expansions
  const [cities, setCities] = useState<boolean>(false);
  const [leaders, setLeaders] = useState<boolean>(false);
  const [edifices, setEdifices] = useState<boolean>(false);
  
  // Sub-options
  const [withDiplomacy, setWithDiplomacy] = useState<boolean>(true);
  const [withExperts, setWithExperts] = useState<boolean>(true);
  
  // House Rules
  const [excludeOptionalCards, setExcludeOptionalCards] = useState<boolean>(false);
  const [fiveCardLeaderDraft, setFiveCardLeaderDraft] = useState<boolean>(false);
  const [edificesBeginner, setEdificesBeginner] = useState<boolean>(false);

  // Interactive Checklist
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const toggleStep = (stepId: string) => {
    setCompletedSteps((prev) => ({
      ...prev,
      [stepId]: !prev[stepId],
    }));
  };

  const resetAllSteps = () => {
    setCompletedSteps({});
  };

  const handlePlayerCountChange = (count: number) => {
    setPlayerCount(count);
    if (count === 8) {
      setCities(true);
    }
    if (mode === "team" && count % 2 !== 0) {
      setMode("single");
    }
  };

  const handleModeChange = (newMode: "single" | "team") => {
    setMode(newMode);
    if (newMode === "team") {
      setCities(true);
      if (playerCount % 2 !== 0) {
        setPlayerCount(4);
      }
    }
  };

  const handleCitiesChange = (checked: boolean) => {
    if (!checked && playerCount === 8) {
      setPlayerCount(7);
    }
    if (!checked && mode === "team") {
      setMode("single");
    }
    setCities(checked);
  };

  const resetDefaults = () => {
    setPlayerCount(4);
    setMode("single");
    setCities(false);
    setLeaders(false);
    setEdifices(false);
    setWithDiplomacy(true);
    setWithExperts(true);
    setExcludeOptionalCards(false);
    setFiveCardLeaderDraft(false);
    setEdificesBeginner(false);
    setCompletedSteps({});
  };

  // Setup Calculations
  const calc = useMemo(() => {
    const isEightPlayers = playerCount === 8;
    
    // Starting Treasury
    let startingCoins = 3;
    if (leaders) {
      startingCoins = 6;
    } else if (edifices && edificesBeginner) {
      startingCoins = 4;
    }

    // Dealing & Hand Size
    const cardsPerPlayer = cities && !isEightPlayers ? 8 : 7;
    const turnsPerAge = cities && !isEightPlayers ? 7 : 6;

    // Guilds to draw: n + 2 (unless 8 players, then 7 + 2 = 9)
    const guildsDrawn = isEightPlayers ? 9 : playerCount + 2;

    // Black cards per age: n (unless 8 players, then 7)
    const blackCardsPerAge = cities ? (isEightPlayers ? 7 : playerCount) : 0;

    // Base Cards required
    const baseCardRequirementDesc = isEightPlayers
      ? "all cards marked 3+, 4+, 5+, 6+, and 7+"
      : `cards with player count ≤ ${playerCount} (remove ${
          Array.from({ length: 7 - playerCount }, (_, i) => playerCount + 1 + i)
            .map((n) => `${n}+`)
            .join(", ")
        })`;

    // Removed Cities cards
    const removedCitiesCards: string[] = [];
    if (cities) {
      if (!withDiplomacy) {
        removedCitiesCards.push("Residence (I)", "Consulate (II)", "Embassy (III)");
      }
      if (excludeOptionalCards) {
        removedCitiesCards.push(
          "Smuggler's Cache (I)",
          "Pigeonhole (I)",
          "Band of Spies (II)",
          "Torture Chamber (III)"
        );
      }
    }

    // Removed Leaders
    const removedLeadersList: { name: string; reason: string }[] = [];
    if (leaders) {
      if (!withExperts) {
        removedLeadersList.push({
          name: "15 Expert leaders",
          reason: "w/o Expert leaders (crown in bottom-left corner)",
        });
      }
      if (!cities) {
        removedLeadersList.push({
          name: "6 Bonus City leaders",
          reason: "w/o Cities (knife in bottom-left corner)",
        });
      }
      if (mode === "team") {
        removedLeadersList.push({
          name: "Archimedes, Hatshepsut, Makeda, Midas",
          reason: "Team Play",
        });
      }
      if (!withDiplomacy) {
        removedLeadersList.push({
          name: "Aspasia",
          reason: "Diplomacy-Free",
        });
      }
      if (excludeOptionalCards) {
        removedLeadersList.push({
          name: "Aganis (Aganice) & Telesilla",
          reason: "Aggressive cards",
        });
      }
    }

    // Wonder Boards Pool: Base includes base boards + Carthage
    const baseBoardsList = [
      "Alexandria",
      "Babylon",
      "Ephesos",
      "Gizah",
      "Halikarnassos",
      "Olympia",
      "Rhodos",
      "Carthage",
    ];

    const activeBoards: string[] = [...baseBoardsList];
    const removedBoards: string[] = [];

    if (cities) {
      activeBoards.push("Petra");
      if (withDiplomacy) {
        activeBoards.push("Byzantium", "Great Wall");
      } else {
        removedBoards.push("Byzantium", "Great Wall");
      }
    } else {
      if (!withDiplomacy) {
        removedBoards.push("Great Wall");
      } else {
        activeBoards.push("Great Wall");
      }
    }

    if (leaders) {
      activeBoards.push("Roma", "Abu Simbel");
    }

    if (edifices) {
      activeBoards.push("Ur");
    }

    // Edifice Participation Pawns:
    // n-1 (3-4 players)
    // n-2 (5-7 players)
    // 5 (8 players)
    let edificePawnsPerAge = playerCount - 1;
    let edificePawnsFormula = `${playerCount} - 1`;
    if (playerCount >= 5 && playerCount <= 7) {
      edificePawnsPerAge = playerCount - 2;
      edificePawnsFormula = `${playerCount} - 2`;
    } else if (playerCount === 8) {
      edificePawnsPerAge = 5;
      edificePawnsFormula = "8 players rule";
    }

    // Sorting tips conditions (Requirement 1):
    // "Experts have crown in bottom-left corner" -> only if Leaders is played without experts
    const showExpertTip = leaders && !withExperts;
    // "City leaders have knife in bottom-left corner" -> only if Leaders is played without Cities
    const showCityLeaderTip = leaders && !cities;

    return {
      isEightPlayers,
      startingCoins,
      cardsPerPlayer,
      turnsPerAge,
      guildsDrawn,
      blackCardsPerAge,
      baseCardRequirementDesc,
      removedCitiesCards,
      removedLeadersList,
      activeBoards,
      removedBoards,
      edificePawnsPerAge,
      edificePawnsFormula,
      showExpertTip,
      showCityLeaderTip,
    };
  }, [
    playerCount,
    mode,
    cities,
    leaders,
    edifices,
    withDiplomacy,
    withExperts,
    excludeOptionalCards,
    fiveCardLeaderDraft,
    edificesBeginner,
  ]);

  const completedCount = Object.values(completedSteps).filter(Boolean).length;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDF5F0] via-[#F8E8E0] to-[#FDF5F0] text-stone-800 pb-12">
      <Header />

      <main className="max-w-4xl mx-auto px-3 sm:px-4 pt-4 sm:pt-6 space-y-3.5">
        {/* Page Title & Quick Controls */}
        <div className="flex items-center justify-between gap-2 border-b border-[#E5D7CE] pb-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#5D4037] flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-[#8D6E63]" />
              Setup Guide
            </h1>
            <p className="text-xs text-stone-600">
              Direct, step-by-step setup instructions for your game.
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={resetDefaults}
              className="text-stone-700 bg-white border-[#D7CCC8] hover:bg-stone-100 text-xs h-7 px-2"
              title="Reset configuration"
            >
              <RotateCcw className="w-3 h-3 mr-1 text-stone-500" />
              Reset
            </Button>
            <Link href="/help">
              <Button
                variant="ghost"
                size="sm"
                className="text-[#5D4037] hover:bg-stone-200/60 text-xs h-7 px-2"
              >
                <BookOpen className="w-3 h-3 mr-1" />
                Rules
              </Button>
            </Link>
          </div>
        </div>

        {/* 1. Configuration Panel (Edge-to-edge, centered & clean) */}
        <div className="bg-white border border-[#E5D7CE] rounded-xl p-3 sm:p-4 shadow-xs space-y-3">
          {/* Row 1: Players & Mode side by side */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-3 items-center">
            {/* Player Count: 7 cols on desktop */}
            <div className="sm:col-span-7 flex flex-col gap-1">
              <span className="text-[11px] font-bold text-[#8D6E63] uppercase tracking-wider">
                Players
              </span>
              <div className="grid grid-cols-6 gap-1 w-full">
                {[3, 4, 5, 6, 7, 8].map((count) => {
                  const isSelected = playerCount === count;
                  const isTeamDisabled = mode === "team" && count % 2 !== 0;
                  return (
                    <button
                      key={count}
                      disabled={isTeamDisabled}
                      onClick={() => handlePlayerCountChange(count)}
                      className={`h-8 w-full rounded-md font-bold text-xs transition-all flex items-center justify-center ${
                        isSelected
                          ? "bg-[#5D4037] text-white shadow-xs ring-1 ring-[#5D4037]"
                          : isTeamDisabled
                          ? "bg-stone-100 text-stone-400 line-through cursor-not-allowed border border-stone-200"
                          : "bg-[#F5ECE5] text-stone-800 hover:bg-[#EBDDD4] border border-[#DFD1C7]"
                      }`}
                    >
                      {count}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Play Mode: 5 cols on desktop */}
            <div className="sm:col-span-5 flex flex-col gap-1">
              <span className="text-[11px] font-bold text-[#8D6E63] uppercase tracking-wider">
                Mode
              </span>
              <div className="grid grid-cols-2 gap-1 w-full bg-[#F5ECE5] p-0.5 rounded-md border border-[#DFD1C7]">
                <button
                  type="button"
                  onClick={() => handleModeChange("single")}
                  className={`h-7 w-full rounded text-xs font-semibold transition-colors flex items-center justify-center ${
                    mode === "single"
                      ? "bg-[#5D4037] text-white shadow-xs"
                      : "text-stone-700 hover:text-stone-900"
                  }`}
                >
                  Single
                </button>
                <button
                  type="button"
                  onClick={() => handleModeChange("team")}
                  className={`h-7 w-full rounded text-xs font-semibold transition-colors flex items-center justify-center ${
                    mode === "team"
                      ? "bg-[#5D4037] text-white shadow-xs"
                      : "text-stone-700 hover:text-stone-900"
                  }`}
                >
                  Team (2v2)
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Expansions (3 balanced edge-to-edge cards) */}
          <div className="space-y-1 pt-1 border-t border-[#F0E4DC]">
            <span className="text-[11px] font-bold text-[#8D6E63] uppercase tracking-wider block">
              Expansions
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 w-full">
              {/* Cities */}
              <div
                className={`p-2 rounded-lg border text-xs transition-all flex items-center justify-between ${
                  cities
                    ? "bg-[#FBF6F3] border-[#8D6E63] shadow-xs"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <label className="flex items-center gap-1.5 cursor-pointer font-semibold text-stone-900 select-none">
                  <input
                    type="checkbox"
                    checked={cities}
                    onChange={(e) => handleCitiesChange(e.target.checked)}
                    className="w-3.5 h-3.5 rounded text-[#5D4037] focus:ring-[#5D4037]"
                  />
                  <Building2 className="w-3.5 h-3.5 text-[#5D4037] shrink-0" />
                  <span>Cities</span>
                </label>
                {cities && (
                  <button
                    type="button"
                    onClick={() => setWithDiplomacy(!withDiplomacy)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                      withDiplomacy
                        ? "bg-[#EAE0D8] text-[#5D4037] border-[#D7CCC8]"
                        : "bg-red-50 text-red-700 border-red-200"
                    }`}
                    title="Toggle Diplomacy"
                  >
                    {withDiplomacy ? "w/ diplomacy" : "w/o diplomacy"}
                  </button>
                )}
              </div>

              {/* Leaders */}
              <div
                className={`p-2 rounded-lg border text-xs transition-all flex items-center justify-between ${
                  leaders
                    ? "bg-[#FBF6F3] border-[#8D6E63] shadow-xs"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <label className="flex items-center gap-1.5 cursor-pointer font-semibold text-stone-900 select-none">
                  <input
                    type="checkbox"
                    checked={leaders}
                    onChange={(e) => setLeaders(e.target.checked)}
                    className="w-3.5 h-3.5 rounded text-[#5D4037] focus:ring-[#5D4037]"
                  />
                  <Crown className="w-3.5 h-3.5 text-[#5D4037] shrink-0" />
                  <span>Leaders</span>
                </label>
                {leaders && (
                  <button
                    type="button"
                    onClick={() => setWithExperts(!withExperts)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                      withExperts
                        ? "bg-[#EAE0D8] text-[#5D4037] border-[#D7CCC8]"
                        : "bg-stone-100 text-stone-600 border-stone-300"
                    }`}
                    title="Toggle Expert leaders"
                  >
                    {withExperts ? "w/ experts" : "w/o experts"}
                  </button>
                )}
              </div>

              {/* Edifices */}
              <div
                className={`p-2 rounded-lg border text-xs transition-all flex items-center justify-between ${
                  edifices
                    ? "bg-[#FBF6F3] border-[#8D6E63] shadow-xs"
                    : "bg-white border-stone-200 hover:border-stone-300"
                }`}
              >
                <label className="flex items-center gap-1.5 cursor-pointer font-semibold text-stone-900 select-none">
                  <input
                    type="checkbox"
                    checked={edifices}
                    onChange={(e) => setEdifices(e.target.checked)}
                    className="w-3.5 h-3.5 rounded text-[#5D4037] focus:ring-[#5D4037]"
                  />
                  <Landmark className="w-3.5 h-3.5 text-[#5D4037] shrink-0" />
                  <span>Edifices</span>
                </label>
                {edifices && !leaders && (
                  <button
                    type="button"
                    onClick={() => setEdificesBeginner(!edificesBeginner)}
                    className={`px-1.5 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                      edificesBeginner
                        ? "bg-amber-100 text-amber-800 border-amber-300"
                        : "bg-stone-100 text-stone-600 border-stone-300"
                    }`}
                    title="Beginner 4 Coins Variant"
                  >
                    {edificesBeginner ? "4 coins" : "3 coins"}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Row 3: House Rules (Clean & edge-to-edge) */}
          <div className="pt-2 border-t border-[#F0E4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#8D6E63] uppercase tracking-wider shrink-0">
              House Rules
            </span>
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              <label className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 cursor-pointer bg-[#F8F1EB] hover:bg-[#F2E7DF] px-2.5 py-1 rounded border border-[#DFD1C7] select-none text-[11px] font-medium text-stone-800 transition-colors">
                <input
                  type="checkbox"
                  checked={excludeOptionalCards}
                  onChange={(e) => setExcludeOptionalCards(e.target.checked)}
                  className="w-3 h-3 rounded text-[#5D4037] focus:ring-[#5D4037]"
                />
                <span>Remove aggressive cards</span>
              </label>

              {leaders && (
                <label className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 cursor-pointer bg-[#F8F1EB] hover:bg-[#F2E7DF] px-2.5 py-1 rounded border border-[#DFD1C7] select-none text-[11px] font-medium text-stone-800 transition-colors">
                  <input
                    type="checkbox"
                    checked={fiveCardLeaderDraft}
                    onChange={(e) => setFiveCardLeaderDraft(e.target.checked)}
                    className="w-3 h-3 rounded text-[#5D4037] focus:ring-[#5D4037]"
                  />
                  <span>5-card draft</span>
                </label>
              )}
            </div>
          </div>
        </div>

        {/* 2. Smaller At-a-Glance Dashboard (Edge-to-edge, centered, no board pool) */}
        <div className="grid grid-cols-3 gap-2 sm:gap-2.5 w-full">
          <div className="bg-white border border-[#E5D7CE] rounded-lg py-2 px-2 sm:px-3 text-center shadow-xs flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-1 text-[11px] text-stone-500 font-medium mb-0.5">
              <Coins className="w-3.5 h-3.5 text-[#8D6E63] shrink-0" />
              <span>Starting Money</span>
            </div>
            <div className="text-sm sm:text-base font-bold text-[#5D4037]">
              {calc.startingCoins} Coins
            </div>
          </div>

          <div className="bg-white border border-[#E5D7CE] rounded-lg py-2 px-2 sm:px-3 text-center shadow-xs flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-1 text-[11px] text-stone-500 font-medium mb-0.5">
              <Layers className="w-3.5 h-3.5 text-[#8D6E63] shrink-0" />
              <span>Hand / Turns</span>
            </div>
            <div className="text-sm sm:text-base font-bold text-[#5D4037]">
              {calc.cardsPerPlayer} Cards <span className="text-[10px] font-normal text-stone-500">({calc.turnsPerAge}t)</span>
            </div>
          </div>

          <div className="bg-white border border-[#E5D7CE] rounded-lg py-2 px-2 sm:px-3 text-center shadow-xs flex flex-col items-center justify-center">
            <div className="flex items-center justify-center gap-1 text-[11px] text-stone-500 font-medium mb-0.5">
              <Users className="w-3.5 h-3.5 text-[#8D6E63] shrink-0" />
              <span>Age III Guilds</span>
            </div>
            <div className="text-sm sm:text-base font-bold text-[#5D4037]">
              {calc.guildsDrawn} Cards
            </div>
          </div>
        </div>

        {/* 3. Concise Setup Instructions (Exact 3 Steps) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-stone-600 uppercase tracking-wider">
              Setup Instructions
            </span>
            {completedCount > 0 && (
              <button
                onClick={resetAllSteps}
                className="text-[11px] text-stone-500 hover:text-stone-800 underline"
              >
                Clear checkmarks
              </button>
            )}
          </div>

          {/* STEP 1: Build Decks & Deal */}
          <Card
            className={`border transition-all ${
              completedSteps["step1"]
                ? "bg-white/60 border-emerald-300 opacity-80"
                : "bg-white border-[#E5D7CE] shadow-xs"
            }`}
          >
            <CardHeader className="py-2.5 px-3.5 sm:px-4 cursor-pointer" onClick={() => toggleStep("step1")}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <button type="button" className="text-stone-400 hover:text-[#5D4037]">
                    {completedSteps["step1"] ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-stone-400 shrink-0" />
                    )}
                  </button>
                  <CardTitle className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-1.5">
                    <span className="text-[#8D6E63] font-mono">Step 1.</span> Build Decks & Deal
                  </CardTitle>
                </div>
                <Badge variant="outline" className="text-[11px] font-mono bg-[#F5ECE5] text-[#5D4037] border-[#DFD1C7]">
                  Deal {calc.cardsPerPlayer} / player
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="px-3.5 sm:px-4 pb-3.5 pt-0 space-y-2 text-xs sm:text-sm text-stone-700">
              <div className="space-y-1.5 bg-[#FAF4EF] rounded-lg p-2.5 border border-[#EDE2D8]">
                <p>
                  • <strong>Base cards:</strong> Keep {calc.baseCardRequirementDesc}. Return the rest to the box.
                </p>

                <p>
                  • <strong>Guilds:</strong> Randomly draw <strong>{calc.guildsDrawn} purple cards</strong> ({calc.isEightPlayers ? "7 + 2 = 9" : `${playerCount} + 2`}) for Age III.{" "}
                  {mode === "team" && (
                    <span className="text-red-700 font-semibold">
                      (Remove Gamers Guild first).
                    </span>
                  )}{" "}
                  Return remaining Guilds to the box.
                </p>

                {cities && (
                  <p>
                    • <strong>Black City cards:</strong> Randomly draw <strong>{calc.blackCardsPerAge} black cards</strong> per Age ({calc.isEightPlayers ? "7 cards" : `${playerCount} cards`}).{" "}
                    {calc.removedCitiesCards.length > 0 && (
                      <span className="text-red-700 font-medium">
                        Remove: {calc.removedCitiesCards.join(", ")}.
                      </span>
                    )}
                  </p>
                )}

                {leaders && (
                  <div className="pt-1.5 border-t border-[#E5D7CE]/80 space-y-1">
                    <p>
                      • <strong>Leaders:</strong>
                      {(calc.showExpertTip || calc.showCityLeaderTip) && (
                        <span className="text-stone-500 text-[11px] ml-1.5">
                          (Sorting tip:{" "}
                          {calc.showExpertTip && "Experts have a crown in bottom-left corner"}
                          {calc.showExpertTip && calc.showCityLeaderTip && "; "}
                          {calc.showCityLeaderTip && "City leaders have a knife in bottom-left corner"}
                          )
                        </span>
                      )}
                    </p>
                    {calc.removedLeadersList.length > 0 && (
                      <p className="text-red-700 font-medium pl-3">
                        Remove: {calc.removedLeadersList.map((l) => `${l.name} (${l.reason})`).join("; ")}.
                      </p>
                    )}
                    <p className="pl-3">
                      Deal <strong>{fiveCardLeaderDraft ? "5" : "4"} leaders</strong> per player. Pick 1, pass to the <strong>right ↺</strong> until 4 are kept
                      {fiveCardLeaderDraft ? " (discard 5th card to box)" : ""}.
                    </p>
                  </div>
                )}

                {edifices && (
                  <p className="pt-1.5 border-t border-[#E5D7CE]/80">
                    • <strong>Edifices / Projects:</strong> Randomly draw 1 project per Age and place in the table center, <strong>Project side up</strong>. Place <strong>{calc.edificePawnsPerAge} tokens (pawns)</strong> on each project ({calc.edificePawnsFormula}). Return extra pawns to the box.
                  </p>
                )}
              </div>

              <div className="bg-white rounded-lg p-2.5 border border-[#E5D7CE] space-y-1">
                <p>
                  • <strong>Shuffle & Deal:</strong> Shuffle each Age deck. Deal <strong>{calc.cardsPerPlayer} cards</strong> to each player.
                </p>
                <p className="text-[11px] text-stone-600">
                  Pass direction: Age I to <strong>left ↻</strong>, Age II to <strong>right ↺</strong>, Age III to <strong>left ↻</strong>.
                </p>
                {leaders && (
                  <p className="text-[11px] text-purple-900 font-medium">
                    ★ Before Age I deal: conduct Leader Recruitment (play 1 leader, tuck for wonder, or discard for 3 coins).
                  </p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* STEP 2: Wonder board build and deal */}
          <Card
            className={`border transition-all ${
              completedSteps["step2"]
                ? "bg-white/60 border-emerald-300 opacity-80"
                : "bg-white border-[#E5D7CE] shadow-xs"
            }`}
          >
            <CardHeader className="py-2.5 px-3.5 sm:px-4 cursor-pointer" onClick={() => toggleStep("step2")}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <button type="button" className="text-stone-400 hover:text-[#5D4037]">
                    {completedSteps["step2"] ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-stone-400 shrink-0" />
                    )}
                  </button>
                  <CardTitle className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-1.5">
                    <span className="text-[#8D6E63] font-mono">Step 2.</span> Wonder Boards: Build & Deal
                  </CardTitle>
                </div>
                <Badge variant="outline" className="text-[11px] font-mono bg-[#F5ECE5] text-[#5D4037] border-[#DFD1C7]">
                  {calc.activeBoards.length} in Pool
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="px-3.5 sm:px-4 pb-3.5 pt-0 space-y-2 text-xs sm:text-sm text-stone-700">
              <div className="bg-[#FAF4EF] rounded-lg p-2.5 border border-[#EDE2D8] space-y-1.5">
                <p>
                  • <strong>Eligible Boards Pool:</strong> {calc.activeBoards.join(", ")}.
                </p>
                <p className="text-[11px] text-stone-600">
                  (Base includes 7 base boards + Carthage. {cities ? "Cities adds Petra, Byzantium, Great Wall. " : ""}{leaders ? "Leaders adds Roma, Abu Simbel. " : ""}{edifices ? "Edifices adds Ur. " : ""})
                </p>
                {calc.removedBoards.length > 0 && (
                  <p className="text-red-700 font-medium">
                    • <strong>Removed:</strong> {calc.removedBoards.join(", ")} (diplomacy boards excluded).
                  </p>
                )}
              </div>

              <p>
                • Randomly deal <strong>1 Wonder board</strong> per player. Players agree to set up either the <strong>Day side</strong> or <strong>Night side</strong> (or mix).
              </p>
            </CardContent>
          </Card>

          {/* STEP 3: Give out money */}
          <Card
            className={`border transition-all ${
              completedSteps["step3"]
                ? "bg-white/60 border-emerald-300 opacity-80"
                : "bg-white border-[#E5D7CE] shadow-xs"
            }`}
          >
            <CardHeader className="py-2.5 px-3.5 sm:px-4 cursor-pointer" onClick={() => toggleStep("step3")}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <button type="button" className="text-stone-400 hover:text-[#5D4037]">
                    {completedSteps["step3"] ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <Circle className="w-5 h-5 text-stone-400 shrink-0" />
                    )}
                  </button>
                  <CardTitle className="text-sm sm:text-base font-bold text-stone-900 flex items-center gap-1.5">
                    <span className="text-[#8D6E63] font-mono">Step 3.</span> Give Out Money
                  </CardTitle>
                </div>
                <Badge variant="outline" className="text-[11px] font-mono bg-[#F5ECE5] text-[#5D4037] border-[#DFD1C7]">
                  {calc.startingCoins} Coins Each
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="px-3.5 sm:px-4 pb-3.5 pt-0 space-y-2 text-xs sm:text-sm text-stone-700">
              <div className="bg-[#FAF4EF] rounded-lg p-2.5 border border-[#EDE2D8] space-y-1">
                <p>
                  • Each player takes <strong>{calc.startingCoins} Coins</strong> from the supply ({leaders ? "6 Coins with Leaders" : edificesBeginner ? "4 Coins with Edifices Beginner" : "3 Coins standard"}).
                </p>
                <p>
                  • Put remaining coins (1, 3{leaders || cities ? ", and 6" : ""}) in the center bank.
                </p>
                <p>
                  • Place Military Conflict tokens in the center reserve.{" "}
                  {cities && (
                    <span>
                      Place Debt tokens (-1, -5){withDiplomacy ? " and Diplomacy tokens" : ""} in supply.{" "}
                    </span>
                  )}
                  {edifices && <span>Place Edifice Debt tokens in supply.</span>}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom CTA to Scorer */}
        <div className="bg-white border border-[#E5D7CE] rounded-xl p-3 sm:p-4 flex items-center justify-between gap-3 shadow-xs">
          <div>
            <h3 className="text-xs sm:text-sm font-bold text-[#5D4037]">Finished playing?</h3>
            <p className="text-[11px] text-stone-500">
              Score your game at the end of Age III with automated totals.
            </p>
          </div>
          <Link href="/">
            <Button size="sm" className="bg-[#5D4037] hover:bg-[#4E342E] text-white font-semibold text-xs h-8 px-3 shrink-0">
              Open Scorer
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
}
