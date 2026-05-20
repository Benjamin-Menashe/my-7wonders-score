"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus } from "lucide-react";

interface CoinTokens { one: number; three: number; six: number; }

interface WealthDetailsProps {
  coinTokens: CoinTokens;
  onCoinTokensChange: (tokens: CoinTokens) => void;
  onScoreChange: (score: number) => void;
}

export const WealthDetails: React.FC<WealthDetailsProps> = ({ coinTokens, onCoinTokensChange, onScoreChange }) => {
  const calculateScore = (tokens: CoinTokens) => {
    const totalMoney = tokens.one * 1 + tokens.three * 3 + tokens.six * 6;
    const score = Math.floor(totalMoney / 3);
    onScoreChange(score);
    return score;
  };
  const update = (type: keyof CoinTokens, delta: number) => {
    const newTokens = { ...coinTokens, [type]: Math.max(0, coinTokens[type] + delta) };
    onCoinTokensChange(newTokens);
    calculateScore(newTokens);
  };
  return (
    <div className="p-3 bg-white border-t">
      <div className="space-y-3 flex flex-col items-center">
        {([
          { type: "one" as keyof CoinTokens, value: 1 },
          { type: "three" as keyof CoinTokens, value: 3 },
          { type: "six" as keyof CoinTokens, value: 6 },
        ] as const).map(({ type, value }) => (
          <div key={type} className="flex items-center gap-3">
            <div className="bg-slate-300 text-slate-800 border-2 border-slate-400 rounded-full w-10 h-10 flex items-center justify-center font-bold text-sm">{value}</div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => update(type, -1)} className="p-1 h-6 w-6 hover:bg-gray-200"><Minus className="w-3 h-3" /></Button>
              <Input type="number" value={coinTokens[type] || ""} onChange={(e) => { const v = Math.max(0, parseInt(e.target.value) || 0); const n = { ...coinTokens, [type]: v }; onCoinTokensChange(n); calculateScore(n); }} className="w-16 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" min="0" />
              <Button variant="ghost" size="sm" onClick={() => update(type, 1)} className="p-1 h-6 w-6 hover:bg-gray-200"><Plus className="w-3 h-3" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
