"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Plus, Minus, X, ChevronDown } from "lucide-react";
import { CommerceCard } from "@/types/scoring";

interface CommerceDetailsProps {
  commerceCards: CommerceCard[];
  onCommerceCardsChange: (cards: CommerceCard[]) => void;
  onScoreChange: (score: number) => void;
}

const commerceCardsList = [
  { name: "Arena", description: "1 point for each stage you constructed", step: 1 },
  { name: "Chamber of Commerce", description: "2 points for each gray card you own", step: 2 },
  { name: "Haven", description: "1 point for each brown card you own", step: 1 },
  { name: "Lighthouse", description: "1 point for each yellow card you own", step: 1 },
  { name: "Ludus", description: "1 point for each red card you own", step: 1 },
];

export const CommerceDetails: React.FC<CommerceDetailsProps> = ({ commerceCards, onCommerceCardsChange, onScoreChange }) => {
  const calculateScore = (cards: CommerceCard[]) => {
    const s = cards.reduce((sum, c) => sum + (c.score || 0), 0);
    onScoreChange(s);
    return s;
  };

  const add = (t: typeof commerceCardsList[0]) => {
    const n = [...commerceCards, { id: `${t.name}-${Date.now()}`, name: t.name, score: 0, description: t.description, step: t.step, isManual: false }];
    onCommerceCardsChange(n);
    calculateScore(n);
  };

  const addManual = () => {
    const n = [{ id: `manual-${Date.now()}`, score: 0, step: 1, isManual: true }, ...commerceCards];
    onCommerceCardsChange(n);
    calculateScore(n);
  };

  const remove = (id: string) => {
    const n = commerceCards.filter(c => c.id !== id);
    onCommerceCardsChange(n);
    calculateScore(n);
  };

  const update = (id: string, score: number) => {
    const n = commerceCards.map(c => c.id === id ? { ...c, score: Math.max(0, score) } : c);
    onCommerceCardsChange(n);
    calculateScore(n);
  };

  const adjust = (id: string, delta: number) => {
    const c = commerceCards.find(x => x.id === id);
    if (c) update(id, (c.score || 0) + delta);
  };

  const addedNames = commerceCards.filter(c => !c.isManual && !c.id.startsWith("manual-")).map(c => c.name);
  const availableCards = commerceCardsList.filter(c => !addedNames.includes(c.name));

  return (
    <div className="p-3 bg-white border-t">
      <div className="flex flex-col items-center space-y-3">
        <div className="flex items-center gap-2">
          <Button onClick={addManual} variant="outline" size="sm" className="border-gray-300 text-black">
            Add Manually
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" disabled={availableCards.length === 0} className="border-gray-300 text-black">
                Select Commerce Card <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 max-h-60 overflow-y-auto">
              {availableCards.map(t => (
                <DropdownMenuItem key={t.name} onClick={() => add(t)} className="cursor-pointer">
                  {t.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {commerceCards.length > 0 && (
          <div className="space-y-3 w-full max-w-sm">
            {commerceCards.map(card => {
              const isManualCard = card.isManual || card.id.startsWith("manual-");
              if (isManualCard) {
                return (
                  <div key={card.id} className="flex items-center justify-center gap-2">
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => adjust(card.id, -1)} className="p-1 h-6 w-6 hover:bg-gray-200">
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Input
                        type="number"
                        value={card.score || ""}
                        onChange={(e) => update(card.id, parseInt(e.target.value) || 0)}
                        className="w-20 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        min="0"
                      />
                      <Button variant="ghost" size="sm" onClick={() => adjust(card.id, 1)} className="p-1 h-6 w-6 hover:bg-gray-200">
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <Button variant="ghost" size="sm" onClick={() => remove(card.id)} className="p-1 h-6 w-6 hover:bg-red-200">
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                );
              }

              return (
                <div key={card.id} className="border rounded-lg p-3 bg-gray-50">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="font-medium text-sm">{card.name}</div>
                    <div className="flex items-center gap-1">
                      <Button variant="ghost" size="sm" onClick={() => adjust(card.id, -(card.step || 1))} className="p-1 h-6 w-6 hover:bg-gray-200">
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Input
                        type="number"
                        value={card.score || ""}
                        onChange={(e) => update(card.id, parseInt(e.target.value) || 0)}
                        className="w-16 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        min="0"
                      />
                      <Button variant="ghost" size="sm" onClick={() => adjust(card.id, card.step || 1)} className="p-1 h-6 w-6 hover:bg-gray-200">
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button variant="ghost" size="sm" onClick={() => remove(card.id)} className="p-1 h-6 w-6 hover:bg-red-200 ml-1">
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  {card.description && <div className="text-xs text-gray-600">{card.description}</div>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
