"use client";
import React from "react";
import { Button } from "@/components/ui/button";
import { WonderBoard, WonderSide } from "@/types/game";

interface WonderBoardDetailsProps {
  wonderBoard: WonderBoard;
  wonderSide: WonderSide;
  boardStages: any[];
  onBoardStagesChange: (stages: any[]) => void;
  onScoreChange: (score: number) => void;
}

type StageDef = number | [number, number];

const boardStagePoints: Record<WonderBoard, Record<WonderSide, StageDef[]>> = {
  alexandria: { day: [3, 0, 7], night: [0, 0, 7] },
  babylon: { day: [3, 0, 7], night: [0, 0] },
  ephesus: { day: [3, 0, 7], night: [2, 3, 5] },
  giza: { day: [3, 5, 7], night: [3, 5, 5, 7] },
  halicarnassus: { day: [3, 0, 7], night: [2, 1, 0] },
  olympia: { day: [3, 0, 7], night: [2, 3, 5] },
  rhodes: { day: [3, 0, 7], night: [3, 4] },
  byzantium: { day: [3, 4, 7], night: [4, 6] },
  petra: { day: [3, 7, 7], night: [3, 14] },
  greatwall: { day: [0, 0, 0, 0], night: [0, 0, 0, 0] },
  carthage: { day: [3, 2, 7], night: [[4, 0], [0, 0]] },
  ur: { day: [3, 0, 7], night: [0, 0, 0] },
  roma: { day: [4, 6], night: [0, 3, 3] },
  unassigned: { day: [], night: [] },
};

export const WonderBoardDetails: React.FC<WonderBoardDetailsProps> = ({
  wonderBoard, wonderSide, boardStages, onBoardStagesChange, onScoreChange,
}) => {
  const calculateScore = (stages: any[], board: WonderBoard, side: WonderSide) => {
    const pts = boardStagePoints[board][side];
    const score = stages.reduce((total, completed, index) => {
      if (completed !== false && pts[index] !== undefined) {
        if (Array.isArray(pts[index])) {
          return total + ((pts[index] as number[])[completed as number] || 0);
        } else {
          return total + (pts[index] as number);
        }
      }
      return total;
    }, 0);
    onScoreChange(score);
    return score;
  };

  const toggle = (stageIndex: number, branch?: number) => {
    if (!wonderBoard || !wonderSide) return;
    const pts = boardStagePoints[wonderBoard][wonderSide];
    const current = [...boardStages];
    while (current.length < pts.length) current.push(false);
    
    // If it's already completed
    if (current[stageIndex] !== false) {
      if (branch !== undefined && current[stageIndex] !== branch) {
        // Switch branches
        current[stageIndex] = branch;
      } else {
        // Toggle off this and subsequent stages
        for (let i = stageIndex; i < current.length; i++) current[i] = false;
      }
    } else {
      // Toggle on: ensure previous stages are completed
      for (let i = 0; i < stageIndex; i++) if (current[i] === false) return;
      current[stageIndex] = branch !== undefined ? branch : true;
    }
    
    onBoardStagesChange(current);
    calculateScore(current, wonderBoard, wonderSide);
  };

  if (wonderBoard === "unassigned") {
    return (
      <div className="p-3 bg-white border-t text-center text-sm text-gray-500 italic">
        Select a board to show stages
      </div>
    );
  }
  const stagePoints = boardStagePoints[wonderBoard][wonderSide];
  const current = [...boardStages];
  while (current.length < stagePoints.length) current.push(false);

  return (
    <div className="p-3 bg-white border-t">
      <div className="flex justify-center">
        <div className="flex gap-2 items-end">
          {stagePoints.map((pointsDef, index) => {
            const isCompleted = current[index] !== false;
            const canComplete = index === 0 || current[index - 1] !== false;
            const lines = Array.from({ length: index + 1 }, (_, i) => (
              <div key={i} className={`w-6 h-1 rounded-full ${isCompleted ? "bg-yellow-400" : "bg-gray-400"}`} />
            ));
            
            if (Array.isArray(pointsDef)) {
              // Render branching stage
              return (
                <div key={index} className="flex flex-col gap-1 items-center bg-gray-50 p-1 rounded-lg border border-gray-200 shadow-sm">
                  <div className="flex flex-col gap-0.5 items-center mb-1">{lines}</div>
                  <div className="flex gap-1">
                    {pointsDef.map((pts, branchIndex) => {
                      const branchSelected = current[index] === branchIndex;
                      return (
                        <Button
                          key={branchIndex}
                          variant="ghost"
                          size="sm"
                          onClick={() => toggle(index, branchIndex)}
                          disabled={!canComplete && current[index] === false}
                          className={`w-8 h-8 flex flex-col items-center justify-center text-[10px] font-bold border-2 ${
                            branchSelected
                              ? "bg-yellow-100 border-yellow-300 hover:bg-yellow-200"
                              : "bg-white border-gray-300 text-gray-600 hover:bg-gray-100"
                          }`}
                        >
                          {pts}
                        </Button>
                      );
                    })}
                  </div>
                </div>
              );
            }

            // Standard non-branching stage
            return (
              <Button key={index} variant="ghost" size="sm" onClick={() => toggle(index)} disabled={!canComplete && !isCompleted}
                className={`w-12 h-12 flex flex-col items-center justify-center text-xs font-bold border-2 ${isCompleted ? "bg-yellow-100 border-yellow-300 hover:bg-yellow-200" : "bg-gray-100 border-gray-300 text-gray-600 hover:bg-gray-200"}`}>
                <div className="flex flex-col gap-0.5 items-center mb-1">{lines}</div>
                <div className="text-[10px]">{pointsDef}</div>
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
