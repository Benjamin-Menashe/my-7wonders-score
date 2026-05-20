"use client";
import React from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus } from "lucide-react";

interface ScienceSymbols { gear: number; tablet: number; compass: number; }
interface ScienceDetailsProps {
  scienceSymbols: ScienceSymbols;
  onScienceSymbolsChange: (symbols: ScienceSymbols) => void;
  onScoreChange: (score: number) => void;
}

const symbols = [
  { type: "gear" as const, label: "Gear", img: "/gear.png" },
  { type: "tablet" as const, label: "Tablet", img: "/tablet.png" },
  { type: "compass" as const, label: "Compass", img: "/protractor.png" },
] as const;

export const ScienceDetails: React.FC<ScienceDetailsProps> = ({ scienceSymbols, onScienceSymbolsChange, onScoreChange }) => {
  const calculateScore = (s: ScienceSymbols) => {
    const total = s.gear * s.gear + s.tablet * s.tablet + s.compass * s.compass
      + Math.min(s.gear, s.tablet, s.compass) * 7;
    onScoreChange(total);
    return total;
  };
  const update = (type: keyof ScienceSymbols, delta: number) => {
    const n = { ...scienceSymbols, [type]: Math.max(0, scienceSymbols[type] + delta) };
    onScienceSymbolsChange(n);
    calculateScore(n);
  };

  return (
    <div className="p-3 bg-white border-t">
      <div className="space-y-3 flex flex-col items-center">
        {symbols.map(({ type, label, img }) => (
          <div key={type} className="flex items-center gap-3">
            {/* Science symbol image */}
            <div className="w-12 h-12 flex items-center justify-center rounded-lg border-2 border-green-400 bg-green-50 overflow-hidden flex-shrink-0">
              <Image src={img} alt={label} width={44} height={44} className="object-contain p-1" />
            </div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => update(type, -1)} className="p-1 h-7 w-7 hover:bg-gray-200">
                <Minus className="w-3 h-3" />
              </Button>
              <Input
                type="number"
                value={scienceSymbols[type] || ""}
                onChange={(e) => {
                  const v = Math.max(0, parseInt(e.target.value) || 0);
                  const n = { ...scienceSymbols, [type]: v };
                  onScienceSymbolsChange(n);
                  calculateScore(n);
                }}
                className="w-16 h-7 text-center text-sm font-bold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                min="0"
              />
              <Button variant="ghost" size="sm" onClick={() => update(type, 1)} className="p-1 h-7 w-7 hover:bg-gray-200">
                <Plus className="w-3 h-3" />
              </Button>
            </div>
          </div>
        ))}
        <div className="text-xs text-gray-500 mt-2 text-center max-w-[320px] leading-relaxed">
          The total score is the sum of the square of each symbol&apos;s count, plus 7 points for each complete set of all three symbols.
        </div>
      </div>
    </div>
  );
};
