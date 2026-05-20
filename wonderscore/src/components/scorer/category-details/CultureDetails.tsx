"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Plus, Minus, X, ChevronDown } from "lucide-react";

interface CultureCard { id: string; score: number; name?: string; isPredefined?: boolean; }
interface CultureDetailsProps {
  cultureCards: CultureCard[];
  onCultureCardsChange: (cards: CultureCard[]) => void;
  onScoreChange: (score: number) => void;
}

const predefinedCards = [
  { name: "Altar", value: 3 }, { name: "Aqueduct", value: 5 }, { name: "Baths", value: 3 },
  { name: "Courthouse", value: 4 }, { name: "Gardens", value: 5 }, { name: "Palace", value: 8 },
  { name: "Pantheon", value: 7 }, { name: "Senate", value: 6 }, { name: "Statue", value: 4 },
  { name: "Theater", value: 3 }, { name: "Temple", value: 4 }, { name: "Town Hall", value: 6 }, { name: "Well", value: 3 },
];

export const CultureDetails: React.FC<CultureDetailsProps> = ({ cultureCards, onCultureCardsChange, onScoreChange }) => {
  const calculateScore = (cards: CultureCard[]) => { const s = cards.reduce((sum, c) => sum + c.score, 0); onScoreChange(s); return s; };
  const addCard = () => { const n = [{ id: `card-${Date.now()}`, score: 0 }, ...cultureCards]; onCultureCardsChange(n); calculateScore(n); };
  const addPredefined = (name: string, value: number) => { const n = [{ id: `card-${Date.now()}-${name}`, score: value, name, isPredefined: true }, ...cultureCards]; onCultureCardsChange(n); calculateScore(n); };
  const remove = (id: string) => { const n = cultureCards.filter(c => c.id !== id); onCultureCardsChange(n); calculateScore(n); };
  const update = (id: string, score: number) => { const n = cultureCards.map(c => c.id === id ? { ...c, score } : c); onCultureCardsChange(n); calculateScore(n); };
  const adjust = (id: string, delta: number) => { const c = cultureCards.find(x => x.id === id); if (c && !c.isPredefined) update(id, Math.max(0, c.score + delta)); };
  const addedNames = cultureCards.filter(c => c.isPredefined).map(c => c.name);
  const available = predefinedCards.filter(c => !addedNames.includes(c.name));
  return (
    <div className="p-3 bg-white border-t">
      <div className="flex flex-col items-center space-y-3">
        <div className="flex items-center gap-2">
          <Button onClick={addCard} variant="outline" size="sm" className="border-gray-300 text-black">Add Manually</Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" disabled={available.length === 0} className="border-gray-300 text-black">Add Specific Card <ChevronDown className="w-3 h-3 ml-1" /></Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 max-h-60 overflow-y-auto">
              {available.map(c => (
                <DropdownMenuItem key={c.name} onClick={() => addPredefined(c.name, c.value)} className="flex justify-between">
                  <span>{c.name}</span><span className="text-sm text-gray-500">{c.value} pts</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {cultureCards.length > 0 && (
          <div className="space-y-2 w-full max-w-xs">
            {cultureCards.map(card => (
              <div key={card.id} className="flex items-center justify-center gap-2">
                {card.isPredefined ? (
                  <div className="flex items-center justify-between w-full">
                    <span className="text-sm font-medium">{card.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm bg-gray-100 px-2 py-1 rounded">{card.score} pts</span>
                      <Button variant="ghost" size="sm" onClick={() => remove(card.id)} className="p-1 h-6 w-6 hover:bg-red-200"><X className="w-3 h-3" /></Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => adjust(card.id, -1)} className="p-1 h-6 w-6 hover:bg-gray-200"><Minus className="w-3 h-3" /></Button>
                      <Input type="number" value={card.score || ""} onChange={(e) => update(card.id, parseInt(e.target.value) || 0)} className="w-20 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none" min="0" />
                      <Button variant="ghost" size="sm" onClick={() => adjust(card.id, 1)} className="p-1 h-6 w-6 hover:bg-gray-200"><Plus className="w-3 h-3" /></Button>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => remove(card.id)} className="p-1 h-6 w-6 hover:bg-red-200"><X className="w-3 h-3" /></Button>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
