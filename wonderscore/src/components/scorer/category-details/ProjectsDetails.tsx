"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Plus, Minus, X, ChevronDown } from "lucide-react";

interface ProjectsCard {
  id: string;
  name: string;
  score: number;
  description: string;
  step: number;
  isManual?: boolean;
}

interface ProjectsDetailsProps {
  projectsCards: ProjectsCard[];
  onProjectsCardsChange: (cards: ProjectsCard[]) => void;
  onScoreChange: (score: number) => void;
}

const projectsCardsList = [
  { name: "Belvedere",        description: "1 point for each stage you constructed",                         step: 1 },
  { name: "Artisan District", description: "2 points for every pair of brown and gray card you own",         step: 2 },
  { name: "Amphitheater",     description: "1 point for every blue card you own",                            step: 1 },
  { name: "Archives",         description: "1 point for every different color in the cards you own",         step: 1 },
  { name: "Agora",            description: "Reapply your highest scoring purple card",                       step: 1 },
];

export const ProjectsDetails: React.FC<ProjectsDetailsProps> = ({ projectsCards, onProjectsCardsChange, onScoreChange }) => {
  const calculateScore = (cards: ProjectsCard[]) => {
    const s = cards.reduce((sum, c) => sum + c.score, 0);
    onScoreChange(s);
    return s;
  };

  const add = (t: typeof projectsCardsList[0]) => {
    const n = [
      { id: `${t.name}-${Date.now()}`, name: t.name, score: 0, description: t.description, step: t.step },
      ...projectsCards,
    ];
    onProjectsCardsChange(n);
    calculateScore(n);
  };

  const addManual = () => {
    const n = [
      { id: `manual-${Date.now()}`, name: "Custom Project", score: 0, description: "Custom project score", step: 1, isManual: true },
      ...projectsCards,
    ];
    onProjectsCardsChange(n);
    calculateScore(n);
  };

  const remove = (id: string) => {
    const n = projectsCards.filter((c) => c.id !== id);
    onProjectsCardsChange(n);
    calculateScore(n);
  };

  const update = (id: string, score: number) => {
    const n = projectsCards.map((c) => (c.id === id ? { ...c, score } : c));
    onProjectsCardsChange(n);
    calculateScore(n);
  };

  const adjust = (id: string, delta: number) => {
    const c = projectsCards.find((x) => x.id === id);
    if (c) update(id, Math.max(0, c.score + delta));
  };

  const availableProjects = projectsCardsList.filter(
    (t) => !projectsCards.some((c) => c.name === t.name)
  );

  return (
    <div className="p-3 bg-white border-t">
      <div className="flex flex-col items-center space-y-3">
        <div className="flex items-center gap-2">
          <Button
            onClick={addManual}
            variant="outline"
            size="sm"
            className="border-gray-300 text-black"
          >
            Add Manually
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                disabled={availableProjects.length === 0}
                className="justify-between border-gray-300 text-black"
              >
                Select a Project <ChevronDown className="w-3 h-3 ml-1" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="bg-white border shadow-lg z-50 w-56 max-h-60 overflow-y-auto">
              {availableProjects.map((t) => (
                <DropdownMenuItem
                  key={t.name}
                  onClick={() => add(t)}
                  className="cursor-pointer flex justify-between"
                >
                  <span>{t.name}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {projectsCards.length > 0 && (
          <div className="space-y-3 w-full">
            {projectsCards.map((card) => {
              const isManualCard = card.isManual || card.id.startsWith("manual-");
              if (isManualCard) {
                return (
                  <div key={card.id} className="flex items-center justify-center gap-2">
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => adjust(card.id, -1)}
                        className="p-1 h-6 w-6 hover:bg-gray-200"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Input
                        type="number"
                        value={card.score || ""}
                        onChange={(e) => update(card.id, parseInt(e.target.value) || 0)}
                        className="w-20 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        min="0"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => adjust(card.id, 1)}
                        className="p-1 h-6 w-6 hover:bg-gray-200"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => remove(card.id)}
                      className="p-1 h-6 w-6 hover:bg-red-200"
                    >
                      <X className="w-3 h-3" />
                    </Button>
                  </div>
                );
              }

              return (
                <div key={card.id} className="border border-cyan-200 rounded-lg p-3 bg-cyan-50">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div className="font-medium text-sm text-cyan-900">{card.name}</div>
                    <div className="flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => adjust(card.id, -card.step)}
                        className="p-1 h-6 w-6 hover:bg-cyan-200"
                      >
                        <Minus className="w-3 h-3" />
                      </Button>
                      <Input
                        type="number"
                        value={card.score || ""}
                        onChange={(e) => update(card.id, parseInt(e.target.value) || 0)}
                        className="w-16 h-6 text-center text-xs [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                        min="0"
                      />
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => adjust(card.id, card.step)}
                        className="p-1 h-6 w-6 hover:bg-cyan-200"
                      >
                        <Plus className="w-3 h-3" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => remove(card.id)}
                        className="p-1 h-6 w-6 hover:bg-red-200 ml-1"
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  {card.description && <div className="text-xs text-cyan-700">{card.description}</div>}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
