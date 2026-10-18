"use client";
import React, { useMemo } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus, Sparkles } from "lucide-react";
import { ScienceSymbols } from "@/types/scoring";

interface ScienceDetailsProps {
  scienceSymbols: ScienceSymbols;
  onScienceSymbolsChange: (symbols: ScienceSymbols) => void;
  onScoreChange: (score: number) => void;
}

export function calculateBestScienceScore(
  baseGear: number,
  baseTablet: number,
  baseCompass: number,
  wildCount: number
): {
  maxScore: number;
  bestGear: number;
  bestTablet: number;
  bestCompass: number;
  addedGear: number;
  addedTablet: number;
  addedCompass: number;
} {
  const g = Math.max(0, baseGear || 0);
  const t = Math.max(0, baseTablet || 0);
  const c = Math.max(0, baseCompass || 0);
  const w = Math.max(0, wildCount || 0);

  if (w === 0) {
    const score = g * g + t * t + c * c + Math.min(g, t, c) * 7;
    return {
      maxScore: score,
      bestGear: g,
      bestTablet: t,
      bestCompass: c,
      addedGear: 0,
      addedTablet: 0,
      addedCompass: 0,
    };
  }

  let maxScore = -1;
  let bestGear = g;
  let bestTablet = t;
  let bestCompass = c;
  let addedGear = 0;
  let addedTablet = 0;
  let addedCompass = 0;

  for (let wg = 0; wg <= w; wg++) {
    for (let wt = 0; wt <= w - wg; wt++) {
      const wc = w - wg - wt;
      const totalG = g + wg;
      const totalT = t + wt;
      const totalC = c + wc;

      const score = totalG * totalG + totalT * totalT + totalC * totalC + Math.min(totalG, totalT, totalC) * 7;

      if (score > maxScore) {
        maxScore = score;
        bestGear = totalG;
        bestTablet = totalT;
        bestCompass = totalC;
        addedGear = wg;
        addedTablet = wt;
        addedCompass = wc;
      }
    }
  }

  return {
    maxScore,
    bestGear,
    bestTablet,
    bestCompass,
    addedGear,
    addedTablet,
    addedCompass,
  };
}

const symbols = [
  { type: "gear" as const, label: "Gear", img: "/gear.png", isWild: false },
  { type: "tablet" as const, label: "Tablet", img: "/tablet.png", isWild: false },
  { type: "compass" as const, label: "Compass", img: "/protractor.png", isWild: false },
  { type: "wild" as const, label: "Any Symbol", img: "/any_science.jpeg", isWild: true },
] as const;

export const ScienceDetails: React.FC<ScienceDetailsProps> = ({ scienceSymbols, onScienceSymbolsChange, onScoreChange }) => {
  const current = {
    gear: scienceSymbols.gear || 0,
    tablet: scienceSymbols.tablet || 0,
    compass: scienceSymbols.compass || 0,
    wild: scienceSymbols.wild || 0,
  };

  const bestResult = useMemo(() => {
    return calculateBestScienceScore(current.gear, current.tablet, current.compass, current.wild);
  }, [current.gear, current.tablet, current.compass, current.wild]);

  const update = (type: keyof ScienceSymbols, delta: number) => {
    const n: ScienceSymbols = {
      ...current,
      [type]: Math.max(0, (current[type] || 0) + delta),
    };
    onScienceSymbolsChange(n);
    const res = calculateBestScienceScore(n.gear || 0, n.tablet || 0, n.compass || 0, n.wild || 0);
    onScoreChange(res.maxScore);
  };

  return (
    <div className="p-3 bg-white border-t">
      <div className="space-y-3 flex flex-col items-center">
        {symbols.map(({ type, label, img, isWild }) => (
          <div key={type} className="flex items-center gap-3">
            {/* Science symbol image */}
            <div className={`w-12 h-12 flex items-center justify-center rounded-lg border-2 overflow-hidden flex-shrink-0 ${
              isWild ? "border-amber-400 bg-amber-50" : "border-green-400 bg-green-50"
            }`}>
              <Image src={img} alt={label} width={44} height={44} className="object-contain p-1" />
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => update(type, -1)} className="p-1 h-7 w-7 hover:bg-gray-200">
                <Minus className="w-3 h-3" />
              </Button>
              <Input
                type="number"
                value={current[type] || ""}
                onChange={(e) => {
                  const v = Math.max(0, parseInt(e.target.value) || 0);
                  const n: ScienceSymbols = { ...current, [type]: v };
                  onScienceSymbolsChange(n);
                  const res = calculateBestScienceScore(n.gear || 0, n.tablet || 0, n.compass || 0, n.wild || 0);
                  onScoreChange(res.maxScore);
                }}
                placeholder="0"
                className="w-16 h-7 text-center text-sm font-bold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                min="0"
              />
              <Button variant="ghost" size="sm" onClick={() => update(type, 1)} className="p-1 h-7 w-7 hover:bg-gray-200">
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </div>
        ))}

        {/* Optimal Wild Assignment Banner */}
        {current.wild > 0 && (
          <div className="bg-emerald-50/80 border border-emerald-300 rounded-xl p-3 text-center text-xs text-emerald-950 font-medium max-w-sm shadow-sm mt-1">
            <div className="font-extrabold flex items-center justify-center gap-1.5 mb-1.5 text-emerald-900">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Optimal Wild Count ({current.wild} {current.wild === 1 ? "symbol" : "symbols"}):</span>
            </div>
            <div className="flex items-center justify-center gap-2.5 text-xs font-black flex-wrap">
              <span className={`px-2 py-0.5 rounded ${bestResult.addedGear > 0 ? "bg-emerald-200/70 text-emerald-950 border border-emerald-300" : "text-stone-700"}`}>
                ⚙️ {bestResult.bestGear} Gears {bestResult.addedGear > 0 && <span className="text-[10px] text-emerald-700">(+{bestResult.addedGear})</span>}
              </span>
              <span className={`px-2 py-0.5 rounded ${bestResult.addedTablet > 0 ? "bg-emerald-200/70 text-emerald-950 border border-emerald-300" : "text-stone-700"}`}>
                📜 {bestResult.bestTablet} Tablets {bestResult.addedTablet > 0 && <span className="text-[10px] text-emerald-700">(+{bestResult.addedTablet})</span>}
              </span>
              <span className={`px-2 py-0.5 rounded ${bestResult.addedCompass > 0 ? "bg-emerald-200/70 text-emerald-950 border border-emerald-300" : "text-stone-700"}`}>
                🧭 {bestResult.bestCompass} Compasses {bestResult.addedCompass > 0 && <span className="text-[10px] text-emerald-700">(+{bestResult.addedCompass})</span>}
              </span>
            </div>
            <div className="text-[11px] text-emerald-800 mt-1.5 pt-1 border-t border-emerald-200/60 font-bold">
              {bestResult.bestGear * bestResult.bestGear + bestResult.bestTablet * bestResult.bestTablet + bestResult.bestCompass * bestResult.bestCompass} (squares) + {Math.min(bestResult.bestGear, bestResult.bestTablet, bestResult.bestCompass) * 7} (sets) = <span className="text-emerald-950 font-black">{bestResult.maxScore} pts</span>
            </div>
          </div>
        )}

        <div className="text-xs text-gray-500 mt-2 text-center max-w-[320px] leading-relaxed">
          The total score is the sum of the square of each symbol&apos;s count, plus 7 points for each complete set of all three symbols. &ldquo;Any Symbol&rdquo; cards are automatically assigned to maximize your victory points.
        </div>
      </div>
    </div>
  );
};
