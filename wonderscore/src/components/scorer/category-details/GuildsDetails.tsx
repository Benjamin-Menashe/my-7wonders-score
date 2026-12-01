"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Plus, Minus, X, ChevronDown } from "lucide-react";
import { GuildsCard } from "@/types/scoring";

interface GuildsDetailsProps {
  guildsCards: GuildsCard[];
  onGuildsCardsChange: (cards: GuildsCard[]) => void;
  onScoreChange: (score: number) => void;
}

interface GuildCardTemplate {
  name: string;
  description?: string;
  step?: number;
  maxScore?: number;
  points?: number;
  isVariable: boolean;
}

const guildsCardsList: GuildCardTemplate[] = [
  { name: "Architects Guild", description: "3 points for each purple card your neighbors own", step: 3, isVariable: true },
  { name: "Builders Guild", description: "1 point for each stage you and your neighbors constructed", step: 1, isVariable: true },
  { name: "Craftsmens Guild", description: "2 points for each gray card your neighbors own", step: 2, isVariable: true },
  { name: "Decorators Guild", description: "7 points if you constructed all your stages", step: 7, maxScore: 7, isVariable: true },
  { name: "Diplomats Guild", description: "1 point for every face-up leader your neighbors own", step: 1, isVariable: true },
  { name: "Forgers Guild", points: 5, isVariable: false },
  { name: "Gamers Guild", description: "1 point for every 3 coins your neighbors own (max 10)", step: 1, maxScore: 10, isVariable: true },
  { name: "Magistrates Guild", description: "1 point for each blue card your neighbors own", step: 1, isVariable: true },
  { name: "Mourners Guild", description: "1 point for every military victory token your neighbors own", step: 1, isVariable: true },
  { name: "Philosophers Guild", description: "1 point for each green card your neighbors own", step: 1, isVariable: true },
  { name: "Shadow Guild", description: "1 point for every black card your neighbors own", step: 1, isVariable: true },
  { name: "Shipowners Guild", description: "1 point for each brown, gray, and purple card you own", step: 1, isVariable: true },
  { name: "Spies Guild", description: "1 point for each red card your neighbors own", step: 1, isVariable: true },
  { name: "Traders Guild", description: "1 point for each yellow card your neighbors own", step: 1, isVariable: true },
  { name: "Workers Guild", description: "1 point for each brown card your neighbors own", step: 1, isVariable: true },
];

export const GuildsDetails: React.FC<GuildsDetailsProps> = ({ guildsCards, onGuildsCardsChange, onScoreChange }) => {
  const calculateScore = (cards: GuildsCard[]) => {
    const s = cards.reduce((sum, c) => sum + (c.score || 0), 0);
    onScoreChange(s);
    return s;
  };

  const add = (t: GuildCardTemplate) => {
    const n = [
      ...guildsCards,
      {
        id: `${t.name}-${Date.now()}`,
        name: t.name,
        score: t.isVariable ? 0 : (t.points || 0),
        description: t.description,
        step: t.step,
        maxScore: t.maxScore,
        isVariable: t.isVariable,
        isManual: false,
      },
    ];
    onGuildsCardsChange(n);
    calculateScore(n);
  };

  const addManual = () => {
    const n = [{ id: `manual-${Date.now()}`, score: 0, step: 1, isManual: true, isVariable: true }, ...guildsCards];
    onGuildsCardsChange(n);
    calculateScore(n);
  };

  const remove = (id: string) => {
    const n = guildsCards.filter(c => c.id !== id);
    onGuildsCardsChange(n);
    calculateScore(n);
  };

  const update = (id: string, score: number) => {
    const card = guildsCards.find(c => c.id === id);
    const maxScore = card?.maxScore ?? Infinity;
    const n = guildsCards.map(c => c.id === id ? { ...c, score: Math.min(Math.max(0, score), maxScore) } : c);
    onGuildsCardsChange(n);
    calculateScore(n);
  };

  const adjust = (id: string, delta: number) => {
    const c = guildsCards.find(x => x.id === id);
    if (c && c.isVariable !== false) update(id, (c.score || 0) + delta);
  };

  const addedNames = guildsCards.filter(c => !c.isManual && !c.id.startsWith("manual-")).map(c => c.name);
  const availableCards = guildsCardsList
    .filter(c => !addedNames.includes(c.name))
    .sort((a, b) => a.name.localeCompare(b.name));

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
                Select Guild Card <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56 max-h-60 overflow-y-auto">
              {availableCards.map(t => (
                <DropdownMenuItem
                  key={t.name}
                  onClick={() => add(t)}
                  className="cursor-pointer flex justify-between"
                >
                  <span>{t.name}</span>
                  {!t.isVariable && (
                    <span className="text-sm text-gray-500">{t.points} pts</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {guildsCards.length > 0 && (
          <div className="space-y-3 w-full max-w-sm">
            {guildsCards.map(card => {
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

              const isVariableCard = card.isVariable ?? (card.name !== "Forgers Guild");

              if (!isVariableCard) {
                return (
                  <div key={card.id} className="flex items-center justify-between w-full">
                    <span className="text-sm font-medium">{card.name}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-sm bg-gray-100 px-2 py-1 rounded">{card.score} pts</span>
                      <Button variant="ghost" size="sm" onClick={() => remove(card.id)} className="p-1 h-6 w-6 hover:bg-red-200">
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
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
                        max={card.maxScore}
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
