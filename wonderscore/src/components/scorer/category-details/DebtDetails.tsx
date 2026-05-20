"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Minus } from "lucide-react";

interface DebtTokens { one: number; two: number; three: number; five: number; }
interface DebtDetailsProps {
  debtTokens: DebtTokens;
  onDebtTokensChange: (tokens: DebtTokens) => void;
  onScoreChange: (score: number) => void;
}

export const DebtDetails: React.FC<DebtDetailsProps> = ({ debtTokens, onDebtTokensChange, onScoreChange }) => {
  const calculateScore = (tokens: DebtTokens) => {
    const score = tokens.one * -1 + tokens.two * -2 + tokens.three * -3 + tokens.five * -5;
    onScoreChange(score);
    return score;
  };
  const update = (type: keyof DebtTokens, delta: number) => {
    const newTokens = { ...debtTokens, [type]: Math.max(0, debtTokens[type] + delta) };
    onDebtTokensChange(newTokens);
    calculateScore(newTokens);
  };
  return (
    <div className="p-3 bg-white border-t">
      <div className="space-y-2 flex flex-col items-center">
        {([
          { type: "one" as keyof DebtTokens, value: -1 },
          { type: "two" as keyof DebtTokens, value: -2 },
          { type: "three" as keyof DebtTokens, value: -3 },
          { type: "five" as keyof DebtTokens, value: -5 },
        ] as const).map(({ type, value }) => (
          <div key={type} className="flex items-center gap-3">
            <div className="bg-gray-700 text-white border-2 border-red-500 w-12 h-8 flex items-center justify-center rounded font-bold text-sm">{value}</div>
            <div className="flex items-center gap-1">
              <Button variant="ghost" size="sm" onClick={() => update(type, -1)} className="p-1 h-6 w-6 hover:bg-gray-200"><Minus className="w-3 h-3" /></Button>
              <Input type="number" value={debtTokens[type] || ""} onChange={(e) => { const v = Math.max(0, parseInt(e.target.value) || 0); const n = { ...debtTokens, [type]: v }; onDebtTokensChange(n); calculateScore(n); }} className="w-16 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" min="0" />
              <Button variant="ghost" size="sm" onClick={() => update(type, 1)} className="p-1 h-6 w-6 hover:bg-gray-200"><Plus className="w-3 h-3" /></Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
