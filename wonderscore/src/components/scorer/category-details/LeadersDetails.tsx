"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
} from "@/components/ui/dropdown-menu";
import { Minus, Plus, X, ChevronDown, Crown } from "lucide-react";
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
  description: string;
  category: "Standard" | "Expert" | "Cities";
}

const leadersCardsList: LeaderTemplate[] = [
  // Standard Leaders - Fixed
  { name: "Sappho", points: 2, isVariable: false, description: "Fixed 2 victory points", category: "Standard" },
  { name: "Zenobia", points: 3, isVariable: false, description: "Fixed 3 victory points", category: "Standard" },
  { name: "Nefertiti", points: 4, isVariable: false, description: "Fixed 4 victory points", category: "Standard" },
  { name: "Cleopatra", points: 5, isVariable: false, description: "Fixed 5 victory points", category: "Standard" },

  // Standard Leaders - Variable / Sets
  { name: "Amytis", points: 0, isVariable: true, step: 2, description: "2 VP for each Wonder stage you constructed", category: "Standard" },
  { name: "Alexander", points: 0, isVariable: true, step: 1, description: "1 VP for each Military Victory token you earned", category: "Standard" },
  { name: "Aristotle", points: 0, isVariable: true, step: 3, description: "3 VP for each complete set of 3 different Science symbols", category: "Standard" },
  { name: "Midas", points: 0, isVariable: true, step: 1, description: "1 VP for each complete set of 3 Coins in your Treasure", category: "Standard" },
  { name: "Phidias", points: 0, isVariable: true, step: 1, description: "1 VP for each Brown card in your City", category: "Standard" },
  { name: "Praxiteles", points: 0, isVariable: true, step: 2, description: "2 VP for each Grey card in your City", category: "Standard" },
  { name: "Nebuchadnezzar", points: 0, isVariable: true, step: 1, description: "1 VP for each Blue card in your City", category: "Standard" },
  { name: "Varro", points: 0, isVariable: true, step: 1, description: "1 VP for each Yellow card in your City", category: "Standard" },
  { name: "Pericles", points: 0, isVariable: true, step: 2, description: "2 VP for each Red card in your City", category: "Standard" },
  { name: "Hypatia", points: 0, isVariable: true, step: 1, description: "1 VP for each Green card in your City", category: "Standard" },
  { name: "Hiram", points: 0, isVariable: true, step: 2, description: "2 VP for each Purple card in your City", category: "Standard" },
  { name: "Justinian", points: 0, isVariable: true, step: 3, description: "3 VP for each complete set of Blue, Red, and Green cards", category: "Standard" },
  { name: "Plato", points: 0, isVariable: true, step: 7, description: "7 VP for each complete set of all 7 card colors", category: "Standard" },

  // Expert Leaders
  { name: "Cynisca", points: 6, isVariable: false, description: "6 VP if you have no Military Defeat tokens in your City", category: "Expert" },
  { name: "Agrippina", points: 7, isVariable: false, description: "7 VP if Agrippina is the only face up Leader in your City", category: "Expert" },
  { name: "Gorgo", points: 0, isVariable: true, step: 1, description: "Points equal to token value for each pair of identical Military Victory tokens", category: "Expert" },
  { name: "Makeda", points: 5, isVariable: false, description: "5 VP only if you have more Coins than each of your neighbors", category: "Expert" },
  { name: "Phryne", points: 5, isVariable: false, description: "5 VP only if you have more Blue cards than each of your neighbors", category: "Expert" },
  { name: "Cornelia", points: 5, isVariable: false, description: "5 VP only if you have more Yellow cards than each of your neighbors", category: "Expert" },
  { name: "Euryptyle", points: 5, isVariable: false, description: "5 VP only if you have more Red cards than each of your neighbors", category: "Expert" },
  { name: "Theano", points: 5, isVariable: false, description: "5 VP only if you have more Green cards than each of your neighbors", category: "Expert" },

  // Bonus Cities Leaders
  { name: "Darius", points: 0, isVariable: true, step: 1, description: "1 VP for each Black card in your City", category: "Cities" },
  { name: "Aspasia", points: 2, isVariable: false, description: "Fixed 2 victory points + take 1 Diplomacy token", category: "Cities" },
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
      id: `${template.name}-${Date.now()}`,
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
      id: `manual-leader-${Date.now()}`,
      name: "Custom Leader",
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
    if (card) {
      updateScore(id, card.score + delta);
    }
  };

  const availableCards = leadersCardsList.filter(
    (t) => !leadersCards.some((c) => c.name === t.name)
  );

  return (
    <div className="p-3 bg-white border-t space-y-4">
      <div className="flex items-center justify-center gap-2 flex-wrap">
        <Button
          onClick={addManual}
          variant="outline"
          size="sm"
          className="border-amber-300 text-stone-850 hover:bg-amber-50"
        >
          Add Custom / Buried
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              disabled={availableCards.length === 0}
              className="justify-between border-amber-300 text-stone-850 hover:bg-amber-50"
            >
              <Crown className="w-3.5 h-3.5 mr-1 text-amber-600" />
              Select Leader Card
              <ChevronDown className="ml-2 h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="bg-white border shadow-lg z-50 w-64 max-h-72 overflow-y-auto">
            {/* Standard Leaders */}
            <DropdownMenuLabel className="text-xs font-bold text-amber-900 bg-amber-50 py-1">
              Standard Leaders
            </DropdownMenuLabel>
            {availableCards
              .filter((c) => c.category === "Standard")
              .map((card) => (
                <DropdownMenuItem
                  key={card.name}
                  onClick={() => addLeader(card)}
                  className="cursor-pointer flex justify-between text-xs"
                >
                  <span className="font-semibold">{card.name}</span>
                  <span className="text-stone-500">
                    {!card.isVariable ? `${card.points} pts` : `+${card.step}/step`}
                  </span>
                </DropdownMenuItem>
              ))}

            {/* Expert Leaders */}
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs font-bold text-amber-900 bg-amber-50 py-1">
              Expert Leaders 👑
            </DropdownMenuLabel>
            {availableCards
              .filter((c) => c.category === "Expert")
              .map((card) => (
                <DropdownMenuItem
                  key={card.name}
                  onClick={() => addLeader(card)}
                  className="cursor-pointer flex justify-between text-xs"
                >
                  <span className="font-semibold">{card.name}</span>
                  <span className="text-stone-500">
                    {!card.isVariable ? `${card.points} pts` : `+${card.step}/step`}
                  </span>
                </DropdownMenuItem>
              ))}

            {/* Cities Expansion Leaders */}
            <DropdownMenuSeparator />
            <DropdownMenuLabel className="text-xs font-bold text-stone-800 bg-stone-100 py-1">
              Bonus Cities Leaders
            </DropdownMenuLabel>
            {availableCards
              .filter((c) => c.category === "Cities")
              .map((card) => (
                <DropdownMenuItem
                  key={card.name}
                  onClick={() => addLeader(card)}
                  className="cursor-pointer flex justify-between text-xs"
                >
                  <span className="font-semibold">{card.name}</span>
                  <span className="text-stone-500">
                    {!card.isVariable ? `${card.points} pts` : `+${card.step}/step`}
                  </span>
                </DropdownMenuItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {leadersCards.length > 0 && (
        <div className="space-y-2.5">
          {leadersCards.map((card) => (
            <div
              key={card.id}
              className="border border-amber-200/80 rounded-lg p-3 bg-amber-50/40 shadow-sm"
            >
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="font-bold text-sm text-amber-950 flex items-center gap-1.5">
                  <Crown className="w-3.5 h-3.5 text-amber-600" />
                  {card.name}
                </div>
                <div className="flex items-center gap-1">
                  {card.isVariable ? (
                    <>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => adjustScore(card.id, -(card.step || 1))}
                        className="p-1 h-6 w-6 hover:bg-amber-100"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Input
                        type="number"
                        value={card.score || ""}
                        onChange={(e) =>
                          updateScore(card.id, parseInt(e.target.value) || 0)
                        }
                        className="w-16 h-6 text-center text-xs font-bold [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none bg-white border-amber-300"
                        min="0"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => adjustScore(card.id, card.step || 1)}
                        className="p-1 h-6 w-6 hover:bg-amber-100"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </>
                  ) : (
                    <span className="text-xs font-bold bg-amber-200/60 text-amber-900 px-2 py-0.5 rounded border border-amber-300">
                      {card.score} pts
                    </span>
                  )}
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeLeader(card.id)}
                    className="p-1 h-6 w-6 hover:bg-red-100 text-stone-500 hover:text-red-700 ml-1"
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
              </div>
              {card.description && (
                <div className="text-xs text-stone-600 leading-tight">
                  {card.description}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
