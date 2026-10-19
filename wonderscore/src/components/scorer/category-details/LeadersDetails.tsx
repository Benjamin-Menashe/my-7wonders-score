"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Minus, Plus, X, ChevronDown } from "lucide-react";
import { LeaderCard } from "@/types/scoring";

interface LeadersDetailsProps {
  leadersCards: LeaderCard[];
  onLeadersCardsChange: (cards: LeaderCard[]) => void;
  onScoreChange: (score: number) => void;
}

interface LeaderTemplate {
  name: string;
  points: number;
  isVariable: boolean;
  step?: number;
  description?: string;
}

const leadersCardsList: LeaderTemplate[] = [
  { name: "Agrippina", points: 7, isVariable: false, description: "7 VP if Agrippina is the only face up Leader in your City" },
  { name: "Alexander", points: 0, isVariable: true, step: 1, description: "1 VP for each Military Victory token you earned" },
  { name: "Amytis", points: 0, isVariable: true, step: 2, description: "2 VP for each Wonder stage you constructed" },
  { name: "Aristotle", points: 0, isVariable: true, step: 3, description: "3 VP for each complete set of 3 different Science symbols" },
  { name: "Aspasia", points: 2, isVariable: false, description: "Fixed 2 victory points + take 1 Diplomacy token" },
  { name: "Cleopatra", points: 5, isVariable: false, description: "Fixed 5 victory points" },
  { name: "Cornelia", points: 5, isVariable: false, description: "5 VP only if you have more Yellow cards than each of your neighbors" },
  { name: "Cynisca", points: 6, isVariable: false, description: "6 VP if you have no Military Defeat tokens in your City" },
  { name: "Darius", points: 0, isVariable: true, step: 1, description: "1 VP for each Black card in your City" },
  { name: "Euryptyle", points: 5, isVariable: false, description: "5 VP only if you have more Red cards than each of your neighbors" },
  { name: "Gorgo", points: 0, isVariable: true, step: 1, description: "Points equal to token value for each pair of identical Military Victory tokens" },
  { name: "Hiram", points: 0, isVariable: true, step: 2, description: "2 VP for each Purple card in your City" },
  { name: "Hypatia", points: 0, isVariable: true, step: 1, description: "1 VP for each Green card in your City" },
  { name: "Justinian", points: 0, isVariable: true, step: 3, description: "3 VP for each complete set of Blue, Red, and Green cards" },
  { name: "Makeda", points: 5, isVariable: false, description: "5 VP only if you have more Coins than each of your neighbors" },
  { name: "Midas", points: 0, isVariable: true, step: 1, description: "1 VP for each complete set of 3 Coins in your Treasure" },
  { name: "Nebuchadnezzar", points: 0, isVariable: true, step: 1, description: "1 VP for each Blue card in your City" },
  { name: "Nefertiti", points: 4, isVariable: false, description: "Fixed 4 victory points" },
  { name: "Pericles", points: 0, isVariable: true, step: 2, description: "2 VP for each Red card in your City" },
  { name: "Phidias", points: 0, isVariable: true, step: 1, description: "1 VP for each Brown card in your City" },
  { name: "Phryne", points: 5, isVariable: false, description: "5 VP only if you have more Blue cards than each of your neighbors" },
  { name: "Plato", points: 0, isVariable: true, step: 7, description: "7 VP for each complete set of all 7 card colors" },
  { name: "Praxiteles", points: 0, isVariable: true, step: 2, description: "2 VP for each Grey card in your City" },
  { name: "Sappho", points: 2, isVariable: false, description: "Fixed 2 victory points" },
  { name: "Theano", points: 5, isVariable: false, description: "5 VP only if you have more Green cards than each of your neighbors" },
  { name: "Varro", points: 0, isVariable: true, step: 1, description: "1 VP for each Yellow card in your City" },
  { name: "Zenobia", points: 3, isVariable: false, description: "Fixed 3 victory points" },
];

export const LeadersDetails: React.FC<LeadersDetailsProps> = ({
  leadersCards,
  onLeadersCardsChange,
  onScoreChange,
}) => {
  const calculateTotal = (cards: LeaderCard[]) => {
    const total = cards.reduce((sum, card) => sum + (card.score || 0), 0);
    onScoreChange(total);
    return total;
  };

  const addLeader = (template: LeaderTemplate) => {
    const newCard: LeaderCard = {
      id: Math.random().toString(36).substr(2, 9),
      name: template.name,
      score: template.points,
      description: template.description,
      isVariable: template.isVariable,
      step: template.step || 1,
    };
    const updated = [...leadersCards, newCard];
    onLeadersCardsChange(updated);
    calculateTotal(updated);
  };

  const addManual = () => {
    const newCard: LeaderCard = {
      id: `manual-${Date.now()}`,
      name: "Custom Card",
      score: 0,
      description: "Custom / Buried Leader score",
      isVariable: true,
      step: 1,
    };
    const updated = [...leadersCards, newCard];
    onLeadersCardsChange(updated);
    calculateTotal(updated);
  };

  const removeLeader = (id: string) => {
    const updated = leadersCards.filter((c) => c.id !== id);
    onLeadersCardsChange(updated);
    calculateTotal(updated);
  };

  const updateScore = (id: string, score: number) => {
    const updated = leadersCards.map((c) =>
      c.id === id ? { ...c, score: Math.max(0, score) } : c
    );
    onLeadersCardsChange(updated);
    calculateTotal(updated);
  };

  const adjustScore = (id: string, delta: number) => {
    const card = leadersCards.find((c) => c.id === id);
    if (card && card.isVariable) {
      const newScore = Math.max(0, card.score + delta);
      updateScore(id, newScore);
    }
  };

  const availableCards = leadersCardsList.filter(
    (t) => !leadersCards.some((c) => c.name === t.name)
  );

  return (
    <div className="p-3 bg-[#FAF8F2] border-t border-stone-200/50">
      <div className="flex flex-col items-center space-y-3">
        <div className="flex items-center gap-2">
          <Button
            onClick={addManual}
            variant="outline"
            size="sm"
            className="border-gray-300 text-black bg-white"
          >
            Add Manually
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                disabled={availableCards.length === 0}
                className="justify-between border-gray-300 text-black bg-white"
              >
                Select Specific Card
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white border shadow-lg z-50 w-56 max-h-60 overflow-y-auto">
              {availableCards.map((card) => (
                <DropdownMenuItem
                  key={card.name}
                  onClick={() => addLeader(card)}
                  className="cursor-pointer flex justify-between"
                >
                  <span>{card.name}</span>
                  {!card.isVariable && (
                    <span className="text-sm text-gray-500">{card.points} pts</span>
                  )}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {leadersCards.length > 0 && (
          <div className="space-y-3 w-full">
            {leadersCards.map((card) => {
              const isManualCard = card.isManual || card.id.startsWith("manual-");
              if (isManualCard) {
                return (
                  <div key={card.id} className="flex items-center justify-center gap-2">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => adjustScore(card.id, -1)}
                        className="p-1 h-6 w-6 hover:bg-stone-200"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Input
                        type="number"
                        value={card.score || ""}
                        onChange={(e) =>
                          updateScore(card.id, parseInt(e.target.value) || 0)
                        }
                        className="w-20 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none bg-white"
                        min="0"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => adjustScore(card.id, 1)}
                        className="p-1 h-6 w-6 hover:bg-stone-200"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => removeLeader(card.id)}
                      className="p-1 h-6 w-6 hover:bg-red-200"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                );
              }

              return (
                <div key={card.id}>
                  {card.isVariable ? (
                    <div className="border rounded-lg p-3 bg-white shadow-sm">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <div className="font-medium text-sm">{card.name}</div>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => adjustScore(card.id, -(card.step || 1))}
                            className="p-1 h-6 w-6 hover:bg-gray-200"
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <Input
                            type="number"
                            value={card.score || ""}
                            onChange={(e) =>
                              updateScore(card.id, parseInt(e.target.value) || 0)
                            }
                            className="w-16 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                            min="0"
                          />
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => adjustScore(card.id, card.step || 1)}
                            className="p-1 h-6 w-6 hover:bg-gray-200"
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => removeLeader(card.id)}
                            className="p-1 h-6 w-6 hover:bg-red-200 ml-1"
                          >
                            <X className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>
                      {card.description && (
                        <div className="text-xs text-gray-600">{card.description}</div>
                      )}
                    </div>
                  ) : (
                    <div className="flex items-center justify-between w-full">
                      <span className="text-sm font-medium">{card.name}</span>
                      <div className="flex items-center gap-2">
                        <span className="text-sm bg-stone-100 px-2 py-1 rounded">
                          {card.score} pts
                        </span>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => removeLeader(card.id)}
                          className="p-1 h-6 w-6 hover:bg-red-200"
                        >
                          <X className="w-3 h-3" />
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
