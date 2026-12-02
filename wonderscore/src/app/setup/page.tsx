"use client";

import { useState, useMemo, useEffect } from "react";
import { 
  Users, 
  Coins, 
  Layers, 
  CheckCircle2, 
  Circle, 
  RotateCcw, 
  SlidersHorizontal
} from "lucide-react";
import Header from "@/components/layout/Header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLocalStorage } from "@/hooks/useLocalStorage";

interface SetupState {
  playerCount: number;
  mode: "single" | "team";
  cities: boolean;
  leaders: boolean;
  edifices: boolean;
  withDiplomacy: boolean;
  withExperts: boolean;
  excludeOptionalCards: boolean;
  fiveCardLeaderDraft: boolean;
  edificesMode: "hard" | "easy";
  completedSteps: Record<string, boolean>;
}

const DEFAULT_SETUP_STATE: SetupState = {
  playerCount: 3,
  mode: "single",
  cities: true,
  leaders: false,
  edifices: false,
  withDiplomacy: true,
  withExperts: true,
  excludeOptionalCards: false,
  fiveCardLeaderDraft: false,
  edificesMode: "easy",
  completedSteps: {},
};

export default function SetupPage() {
  const [mounted, setMounted] = useState(false);
  const [setupState, setSetupState] = useLocalStorage<SetupState>(
    "7w-setup-config",
    DEFAULT_SETUP_STATE
  );

  useEffect(() => {
    setMounted(true);
  }, []);

  const {
    playerCount = 3,
    mode = "single",
    cities = true,
    leaders = false,
    edifices = false,
    withDiplomacy = true,
    withExperts = true,
    excludeOptionalCards = false,
    fiveCardLeaderDraft = false,
    edificesMode = "easy",
    completedSteps = {},
  } = setupState || DEFAULT_SETUP_STATE;

  const toggleStep = (stepId: string) => {
    setSetupState((prev) => ({
      ...prev,
      completedSteps: {
        ...(prev.completedSteps || {}),
        [stepId]: !prev.completedSteps?.[stepId],
      },
    }));
  };

  const resetAllSteps = () => {
    setSetupState((prev) => ({
      ...prev,
      completedSteps: {},
    }));
  };

  const handlePlayerCountChange = (count: number) => {
    setSetupState((prev) => {
      let newCities = prev.cities;
      let newMode = prev.mode;
      if (count === 8) {
        newCities = true;
      }
      if (prev.mode === "team" && count % 2 !== 0) {
        newMode = "single";
      }
      return {
        ...prev,
        playerCount: count,
        cities: newCities,
        mode: newMode,
      };
    });
  };

  const handleModeChange = (newMode: "single" | "team") => {
    setSetupState((prev) => {
      let newCount = prev.playerCount;
      let newCities = prev.cities;
      if (newMode === "team") {
        newCities = true;
        if (prev.playerCount % 2 !== 0) {
          newCount = 4;
        }
      }
      return {
        ...prev,
        mode: newMode,
        cities: newCities,
        playerCount: newCount,
      };
    });
  };

  const handleCitiesChange = (checked: boolean) => {
    setSetupState((prev) => {
      let newCount = prev.playerCount;
      let newMode = prev.mode;
      if (!checked && prev.playerCount === 8) {
        newCount = 7;
      }
      if (!checked && prev.mode === "team") {
        newMode = "single";
      }
      return {
        ...prev,
        cities: checked,
        playerCount: newCount,
        mode: newMode,
      };
    });
  };

  const setLeaders = (val: boolean) => {
    setSetupState((prev) => ({ ...prev, leaders: val }));
  };

  const setEdifices = (val: boolean) => {
    setSetupState((prev) => ({ ...prev, edifices: val }));
  };

  const setWithDiplomacy = (val: boolean) => {
    setSetupState((prev) => ({ ...prev, withDiplomacy: val }));
  };

  const setWithExperts = (val: boolean) => {
    setSetupState((prev) => ({ ...prev, withExperts: val }));
  };

  const setEdificesMode = (val: "hard" | "easy") => {
    setSetupState((prev) => ({ ...prev, edificesMode: val }));
  };

  const setExcludeOptionalCards = (val: boolean) => {
    setSetupState((prev) => ({ ...prev, excludeOptionalCards: val }));
  };

  const setFiveCardLeaderDraft = (val: boolean) => {
    setSetupState((prev) => ({ ...prev, fiveCardLeaderDraft: val }));
  };

  const resetDefaults = () => {
    setSetupState(DEFAULT_SETUP_STATE);
  };

  // Setup Calculations
  const calc = useMemo(() => {
    const isEightPlayers = playerCount === 8;
    
    // Starting Treasury: 3 standard, 6 with Leaders. Edifices Easy mode adds +1 extra coin (4 without leaders, 7 with leaders).
    let startingCoins = leaders ? 6 : 3;
    if (edifices && edificesMode === "easy") {
      startingCoins += 1;
    }

    // Dealing & Hand Size
    const cardsPerPlayer = cities && !isEightPlayers ? 8 : 7;

    // Guilds to draw: n + 2 (unless 8 players, then 7 + 2 = 9)
    const guildsDrawn = isEightPlayers ? 9 : playerCount + 2;

    // Black cards per age: n (unless 8 players, then 7)
    const blackCardsPerAge = cities ? (isEightPlayers ? 7 : playerCount) : 0;

    // Base Cards required
    const removedBaseCardsDesc = isEightPlayers
      ? ""
      : Array.from({ length: 7 - playerCount }, (_, i) => playerCount + 1 + i)
          .map((n) => `${n}+`)
          .join(", ");

    // Removed Guild cards
    const removedGuildCards: string[] = [];
    if (mode === "team") {
      removedGuildCards.push("Gamers Guild (Ἡ τῶν παιζόντων ἑταιρία)");
    }
    if (!cities) {
      removedGuildCards.push(
        "Shadow Guild (Societas Umbrarum)",
        "Forgers Guild (Societas Adulteratarum Monetae)"
      );
    }
    if (!leaders) {
      removedGuildCards.push("Diplomats Guild");
    }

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
          reason: "crown symbol in bottom-left corner",
        });
      }
      if (!cities) {
        removedLeadersList.push({
          name: "6 Bonus City leaders",
          reason: "knife symbol in bottom-left corner",
        });
      }
      if (mode === "team") {
        const teamLeaders = withExperts
          ? "Archimedes, Hatshepsut, Makeda, Midas"
          : "Archimedes, Hatshepsut, Midas";
        removedLeadersList.push({
          name: teamLeaders,
          reason: "",
        });
      }
      if (!withDiplomacy) {
        removedLeadersList.push({
          name: "Aspasia",
          reason: "",
        });
      }
      if (excludeOptionalCards && withExperts) {
        removedLeadersList.push({
          name: "Aganice, Telesilla",
          reason: "",
        });
      }
    }

    // Wonder Boards Pool: 14 total boards partitioned across Base and expansions
    const activeBoards: string[] = [
      "Alexandria",
      "Babylon",
      "Ephesos",
      "Gizah",
      "Halikarnassos",
      "Olympia",
      "Rhodos",
      "Carthage",
    ];
    const removedBoards: string[] = [];

    // Cities boards: Petra, Byzantium, Great Wall
    if (cities) {
      activeBoards.push("Petra");
      if (withDiplomacy) {
        activeBoards.push("Byzantium", "Great Wall (萬里長城)");
      } else {
        removedBoards.push("Byzantium", "Great Wall (萬里長城)");
      }
    } else {
      removedBoards.push("Petra", "Byzantium", "Great Wall (萬里長城)");
    }

    // Leaders boards: Roma, Abu Simbel (also removed if playing without experts)
    if (leaders && withExperts) {
      activeBoards.push("Roma", "Abu Simbel");
    } else {
      removedBoards.push("Roma", "Abu Simbel");
    }

    // Edifices boards: Ur
    if (edifices) {
      activeBoards.push("Ur");
    } else {
      removedBoards.push("Ur");
    }

    // Leaders drawn pool: 4 per player (or 5 if 5-card draft)
    const leadersDrawn = playerCount * (fiveCardLeaderDraft ? 5 : 4);

    // Edifice Participation Pawns:
    // n-1 (3-4 players), n-2 (5-7 players), 5 (8 players)
    let edificePawnsPerAge = playerCount - 1;
    if (playerCount >= 5 && playerCount <= 7) {
      edificePawnsPerAge = playerCount - 2;
    } else if (playerCount === 8) {
      edificePawnsPerAge = 5;
    }

    return {
      isEightPlayers,
      startingCoins,
      cardsPerPlayer,
      guildsDrawn,
      blackCardsPerAge,
      leadersDrawn,
      removedBaseCardsDesc,
      removedGuildCards,
      removedCitiesCards,
      removedLeadersList,
      activeBoards,
      removedBoards,
      edificePawnsPerAge,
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
    edificesMode,
  ]);

  const completedCount = Object.values(completedSteps).filter(Boolean).length;

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#FDF5F0] via-[#F8E8E0] to-[#FDF5F0] text-stone-800 pb-12">
        <Header />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDF5F0] via-[#F8E8E0] to-[#FDF5F0] text-stone-800 pb-12">
      <Header />

      <main className="max-w-4xl mx-auto px-3 sm:px-4 pt-4 sm:pt-6 space-y-3.5">
        {/* Page Title & Quick Controls */}
        <div className="flex items-center justify-between gap-2 border-b border-[#E5D7CE] pb-3">
          <div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-[#5D4037] flex items-center gap-2">
              <SlidersHorizontal className="w-5 h-5 text-[#8D6E63]" />
              Quick Setup Guide
            </h1>
            <p className="text-xs text-stone-600">
              Quick step-by-step setup instructions
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <Button
              variant="outline"
              size="sm"
              onClick={resetDefaults}
              className="text-stone-700 bg-white border-[#D7CCC8] hover:bg-stone-100 text-xs h-7 px-2.5 font-medium"
              title="Reset configuration"
            >
              <RotateCcw className="w-3 h-3 mr-1 text-stone-500" />
              Reset
            </Button>
          </div>
        </div>

        {/* 1. Configuration Panel */}
        <div className="bg-white border border-[#E5D7CE] rounded-xl p-3 sm:p-4 shadow-xs space-y-3">
          {/* Row 1: Players & Mode */}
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
                  className={`h-8 w-full rounded text-xs font-semibold transition-colors flex items-center justify-center ${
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
                  className={`h-8 w-full rounded text-xs font-semibold transition-colors flex items-center justify-center ${
                    mode === "team"
                      ? "bg-[#5D4037] text-white shadow-xs"
                      : "text-stone-700 hover:text-stone-900"
                  }`}
                >
                  Team
                </button>
              </div>
            </div>
          </div>

          {/* Row 2: Expansions with clean Slider Buttons */}
          <div className="space-y-1.5 pt-1 border-t border-[#F0E4DC]">
            <span className="text-[11px] font-bold text-[#8D6E63] uppercase tracking-wider block">
              Expansions
            </span>
            {/* 3 Expansions on the same line with slider directly below each */}
            <div className="grid grid-cols-3 gap-1.5 sm:gap-2 w-full items-start">
              {/* Column 1: Cities */}
              <div className="flex flex-col gap-1 w-full">
                <button
                  type="button"
                  onClick={() => handleCitiesChange(!cities)}
                  className={`h-8.5 sm:h-9 w-full rounded-md font-bold text-[11px] sm:text-xs transition-all flex items-center justify-center gap-1 px-1 ${
                    cities
                      ? "bg-[#5D4037] text-white shadow-xs ring-1 ring-[#5D4037]"
                      : "bg-[#F5ECE5] text-stone-800 hover:bg-[#EBDDD4] border border-[#DFD1C7]"
                  }`}
                >
                  <span>🏰 Cities</span>
                </button>

                <div
                  className={`flex flex-col items-center gap-0.5 bg-[#FAF4EF] p-1 rounded-md border border-[#EDE2D8] transition-opacity ${
                    !cities ? "opacity-40 pointer-events-none select-none" : ""
                  }`}
                >
                  <span className="text-[10px] font-bold text-[#8D6E63] uppercase tracking-wider">
                    Diplomacy
                  </span>
                  <div className="grid grid-cols-2 gap-0.5 bg-[#F5ECE5] p-0.5 rounded w-full border border-[#DFD1C7]">
                    <button
                      type="button"
                      disabled={!cities}
                      onClick={() => setWithDiplomacy(true)}
                      className={`h-6 text-[10px] font-bold rounded transition-all flex items-center justify-center ${
                        withDiplomacy && cities
                          ? "bg-[#5D4037] text-white shadow-xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      With
                    </button>
                    <button
                      type="button"
                      disabled={!cities}
                      onClick={() => setWithDiplomacy(false)}
                      className={`h-6 text-[10px] font-bold rounded transition-all flex items-center justify-center ${
                        !withDiplomacy && cities
                          ? "bg-[#5D4037] text-white shadow-xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      Without
                    </button>
                  </div>
                </div>
              </div>

              {/* Column 2: Leaders */}
              <div className="flex flex-col gap-1 w-full">
                <button
                  type="button"
                  onClick={() => setLeaders(!leaders)}
                  className={`h-8.5 sm:h-9 w-full rounded-md font-bold text-[11px] sm:text-xs transition-all flex items-center justify-center gap-1 px-1 ${
                    leaders
                      ? "bg-[#5D4037] text-white shadow-xs ring-1 ring-[#5D4037]"
                      : "bg-[#F5ECE5] text-stone-800 hover:bg-[#EBDDD4] border border-[#DFD1C7]"
                  }`}
                >
                  <span>👑 Leaders</span>
                </button>

                <div
                  className={`flex flex-col items-center gap-0.5 bg-[#FAF4EF] p-1 rounded-md border border-[#EDE2D8] transition-opacity ${
                    !leaders ? "opacity-40 pointer-events-none select-none" : ""
                  }`}
                >
                  <span className="text-[10px] font-bold text-[#8D6E63] uppercase tracking-wider">
                    Experts
                  </span>
                  <div className="grid grid-cols-2 gap-0.5 bg-[#F5ECE5] p-0.5 rounded w-full border border-[#DFD1C7]">
                    <button
                      type="button"
                      disabled={!leaders}
                      onClick={() => setWithExperts(true)}
                      className={`h-6 text-[10px] font-bold rounded transition-all flex items-center justify-center ${
                        withExperts && leaders
                          ? "bg-[#5D4037] text-white shadow-xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      With
                    </button>
                    <button
                      type="button"
                      disabled={!leaders}
                      onClick={() => setWithExperts(false)}
                      className={`h-6 text-[10px] font-bold rounded transition-all flex items-center justify-center ${
                        !withExperts && leaders
                          ? "bg-[#5D4037] text-white shadow-xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      Without
                    </button>
                  </div>
                </div>
              </div>

              {/* Column 3: Edifices */}
              <div className="flex flex-col gap-1 w-full">
                <button
                  type="button"
                  onClick={() => setEdifices(!edifices)}
                  className={`h-8.5 sm:h-9 w-full rounded-md font-bold text-[11px] sm:text-xs transition-all flex items-center justify-center gap-1 px-1 ${
                    edifices
                      ? "bg-[#5D4037] text-white shadow-xs ring-1 ring-[#5D4037]"
                      : "bg-[#F5ECE5] text-stone-800 hover:bg-[#EBDDD4] border border-[#DFD1C7]"
                  }`}
                >
                  <span>🏗️ Edifices</span>
                </button>

                <div
                  className={`flex flex-col items-center gap-0.5 bg-[#FAF4EF] p-1 rounded-md border border-[#EDE2D8] transition-opacity ${
                    !edifices ? "opacity-40 pointer-events-none select-none" : ""
                  }`}
                >
                  <span className="text-[10px] font-bold text-[#8D6E63] uppercase tracking-wider">
                    Mode
                  </span>
                  <div className="grid grid-cols-2 gap-0.5 bg-[#F5ECE5] p-0.5 rounded w-full border border-[#DFD1C7]">
                    <button
                      type="button"
                      disabled={!edifices}
                      onClick={() => setEdificesMode("easy")}
                      className={`h-6 text-[10px] font-bold rounded transition-all flex items-center justify-center ${
                        edificesMode === "easy" && edifices
                          ? "bg-[#5D4037] text-white shadow-xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      Easy
                    </button>
                    <button
                      type="button"
                      disabled={!edifices}
                      onClick={() => setEdificesMode("hard")}
                      className={`h-6 text-[10px] font-bold rounded transition-all flex items-center justify-center ${
                        edificesMode === "hard" && edifices
                          ? "bg-[#5D4037] text-white shadow-xs"
                          : "text-stone-600 hover:text-stone-900"
                      }`}
                    >
                      Hard
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Row 3: House Rules */}
          <div className="pt-2 border-t border-[#F0E4DC] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-[#8D6E63] uppercase tracking-wider shrink-0">
              House Rules
            </span>
            <div className="flex flex-wrap items-center gap-1.5 w-full sm:w-auto">
              <label className="flex-1 sm:flex-initial flex items-center justify-center gap-1.5 cursor-pointer bg-[#F8F1EB] hover:bg-[#F2E7DF] px-2.5 py-1.5 min-h-[32px] rounded border border-[#DFD1C7] select-none text-[11px] font-medium text-stone-800 transition-colors">
                <input
                  type="checkbox"
                  checked={excludeOptionalCards}
                  onChange={(e) => setExcludeOptionalCards(e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-[#5D4037] focus:ring-[#5D4037]"
                />
                <span>Remove bad cards</span>
              </label>

              <label
                className={`flex-1 sm:flex-initial flex items-center justify-center gap-1.5 px-2.5 py-1.5 min-h-[32px] rounded border select-none text-[11px] font-medium transition-colors ${
                  !leaders
                    ? "opacity-50 cursor-not-allowed bg-stone-100 text-stone-400 border-stone-200"
                    : "cursor-pointer bg-[#F8F1EB] hover:bg-[#F2E7DF] text-stone-800 border-[#DFD1C7]"
                }`}
                title={!leaders ? "Enable Leaders to activate 5-card draft" : undefined}
              >
                <input
                  type="checkbox"
                  disabled={!leaders}
                  checked={leaders && fiveCardLeaderDraft}
                  onChange={(e) => setFiveCardLeaderDraft(e.target.checked)}
                  className="w-3.5 h-3.5 rounded text-[#5D4037] focus:ring-[#5D4037] disabled:opacity-50"
                />
                <span>5-card leader draft</span>
              </label>
            </div>
          </div>
        </div>

        {/* 2. Smaller At-a-Glance Dashboard (Edge-to-edge, centered, starting cards per hand) */}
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
              <span>Cards per Hand</span>
            </div>
            <div className="text-sm sm:text-base font-bold text-[#5D4037]">
              {calc.cardsPerPlayer} Cards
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

          {/* STEP 1: Cards */}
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
                  <CardTitle className="text-sm sm:text-base font-bold text-black font-mono">
                    Step 1. Cards
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-3.5 sm:px-4 pb-3.5 pt-0 space-y-2 text-xs sm:text-sm text-stone-700">
              {/* Box 1: Card Preparation */}
              <div className="space-y-1.5 bg-[#FAF4EF] rounded-lg p-2.5 border border-[#EDE2D8]">
                {/* Base Cards: remove first, then sort */}
                <p>
                  • <strong>Base cards:</strong>{" "}
                  {calc.isEightPlayers ? (
                    <span>Keep all cards marked 3+ through 7+ (no base cards removed).</span>
                  ) : (
                    <span>
                      Remove cards marked {calc.removedBaseCardsDesc} and return them to the box. Keep cards with player count ≤ {playerCount}.
                    </span>
                  )}{" "}
                  Then, sort into three Age decks (Age I, Age II, Age III).
                </p>

                {/* Purple Guild Cards */}
                <p>
                  • <strong>Purple Guild cards:</strong>{" "}
                  {calc.removedGuildCards.length > 0 && (
                    <>
                      First remove <span className="text-red-700 font-medium">{calc.removedGuildCards.join(", ")}</span>.{" "}
                    </>
                  )}
                  Randomly draw <strong>{calc.guildsDrawn} purple Guild cards</strong> and add to Age III deck. Return remaining cards into the box.
                </p>

                {/* Black City Cards */}
                {cities && (
                  <p>
                    • <strong>Black City cards:</strong>{" "}
                    {calc.removedCitiesCards.length > 0 && (
                      <>
                        First remove <span className="text-red-700 font-medium">{calc.removedCitiesCards.join(", ")}</span>.{" "}
                      </>
                    )}
                    Randomly draw <strong>{calc.blackCardsPerAge} black cards per Age</strong> and add them to their respective Age deck. Return remaining cards to the box.
                  </p>
                )}

                {/* Leader Cards */}
                {leaders && (
                  <p>
                    • <strong>Leader cards:</strong>{" "}
                    {calc.removedLeadersList.length > 0 && (
                      <>
                        First remove{" "}
                        <span className="text-red-700 font-medium">
                          {calc.removedLeadersList
                            .map((l) => (l.reason ? `${l.name} (${l.reason})` : l.name))
                            .join("; ")}
                        </span>.{" "}
                      </>
                    )}
                    Randomly draw <strong>{calc.leadersDrawn} cards</strong>. Return remaining leaders to the box.
                  </p>
                )}

                {/* Edifices */}
                {edifices && (
                  <p>
                    • <strong>Edifices / Projects:</strong> Randomly draw 1 project per Age and place in the table center, <strong>Project side up</strong>. Place <strong>{calc.edificePawnsPerAge} tokens (pawns)</strong> on each project. Return extra pawns to the box.
                  </p>
                )}
              </div>

              {/* Box 2: Deal & Shuffle */}
              <div className="bg-white rounded-lg p-2.5 border border-[#E5D7CE] space-y-1.5">
                {leaders && (
                  <p>
                    • <strong>Leaders:</strong> Shuffle Leaders and deal <strong>{fiveCardLeaderDraft ? "5" : "4"} cards</strong> each. Pick 1 and pass until 4 are kept{fiveCardLeaderDraft ? " (discard 5th card to the box)" : ""}.
                  </p>
                )}
                <p>
                  • <strong>Age decks:</strong> Shuffle each Age deck. Deal <strong>{calc.cardsPerPlayer} cards</strong> each for Age I, and set Age II and Age III decks face-down.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* STEP 2: Boards */}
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
                  <CardTitle className="text-sm sm:text-base font-bold text-black font-mono">
                    Step 2. Boards
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-3.5 sm:px-4 pb-3.5 pt-0 space-y-2 text-xs sm:text-sm text-stone-700">
              <div className="bg-[#FAF4EF] rounded-lg p-2.5 border border-[#EDE2D8] space-y-1.5">
                <p>
                  • <strong>Boards to include:</strong> {calc.activeBoards.join(", ")}.
                </p>
                <p className="text-red-700 font-medium">
                  • <strong>Boards to remove:</strong> {calc.removedBoards.length > 0 ? calc.removedBoards.join(", ") : "None"}.
                </p>
              </div>

              <p>
                • Randomly deal <strong>1 Wonder board</strong> per player. Players agree to set up either the <strong>Day side</strong> or <strong>Night side</strong> (or mix).
              </p>
            </CardContent>
          </Card>

          {/* STEP 3: Coins */}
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
                  <CardTitle className="text-sm sm:text-base font-bold text-black font-mono">
                    Step 3. Coins
                  </CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent className="px-3.5 sm:px-4 pb-3.5 pt-0 space-y-2 text-xs sm:text-sm text-stone-700">
              <div className="bg-[#FAF4EF] rounded-lg p-2.5 border border-[#EDE2D8] space-y-1">
                <p>
                  • Each player takes <strong>{calc.startingCoins} Coins</strong> from the supply{edifices && edificesMode === "easy" ? " (+1 extra coin for Edifices Easy Mode)" : ""}.
                </p>
                <p>
                  • Put remaining coins in the center bank.
                </p>
                <p>
                  • Place Military Conflict tokens in the center reserve.
                </p>
                {cities && (
                  <p>
                    • Place Debt tokens{withDiplomacy ? " and Diplomacy tokens" : ""} in the reserve.
                  </p>
                )}
                {!cities && edifices && (
                  <p>
                    • Place Debt tokens in the reserve.
                  </p>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
