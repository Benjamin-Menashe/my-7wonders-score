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

type StageDef = number | [number, number] | "custom";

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
  abusimbel: { day: [3, 5, "custom"], night: ["custom", "custom"] },
  unassigned: { day: [], night: [] },
};

export const WonderBoardDetails: React.FC<WonderBoardDetailsProps> = ({
  wonderBoard, wonderSide, boardStages, onBoardStagesChange, onScoreChange,
}) => {
  const isStageActive = (stageState: any, def: StageDef) => {
    if (stageState === false || stageState === undefined || stageState === null) return false;
    if (def === "custom") {
      if (typeof stageState === "object" && stageState !== null) {
        return stageState.completed === true;
      }
      return true;
    }
    return true;
  };

  const calculateScore = (stages: any[], board: WonderBoard, side: WonderSide) => {
    const pts = boardStagePoints[board][side];
    const score = stages.reduce((total, stageState, index) => {
      if (stageState !== false && pts[index] !== undefined) {
        if (pts[index] === "custom") {
          if (typeof stageState === "object" && stageState !== null) {
            if (stageState.completed) {
              const num = parseInt(stageState.value) || 0;
              return total + num;
            }
            return total;
          } else if (typeof stageState === "number") {
            return total + stageState;
          }
          return total;
        } else if (Array.isArray(pts[index])) {
          return total + ((pts[index] as number[])[stageState as number] || 0);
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
    
    // Custom stage toggle
    if (pts[stageIndex] === "custom") {
      const state = current[stageIndex];
      const isCompleted = isStageActive(state, pts[stageIndex]);

      if (isCompleted) {
        for (let i = stageIndex; i < current.length; i++) current[i] = false;
      } else {
        for (let i = 0; i < stageIndex; i++) if (!isStageActive(current[i], pts[i])) return;
        const prevVal = typeof state === "object" && state !== null ? state.value : "";
        current[stageIndex] = { completed: true, value: prevVal !== "" ? prevVal : "" };
      }

      onBoardStagesChange(current);
      calculateScore(current, wonderBoard, wonderSide);
      return;
    }

    const isCurrentCompleted = isStageActive(current[stageIndex], pts[stageIndex]);

    // If it's already completed
    if (isCurrentCompleted) {
      if (branch !== undefined && current[stageIndex] !== branch) {
        // Switch branches
        current[stageIndex] = branch;
      } else {
        // Toggle off this and subsequent stages
        for (let i = stageIndex; i < current.length; i++) current[i] = false;
      }
    } else {
      // Toggle on: ensure previous stages are completed
      for (let i = 0; i < stageIndex; i++) if (!isStageActive(current[i], pts[i])) return;
      current[stageIndex] = branch !== undefined ? branch : true;
    }
    
    onBoardStagesChange(current);
    calculateScore(current, wonderBoard, wonderSide);
  };

  const handleCustomValueChange = (stageIndex: number, rawValue: string) => {
    if (!wonderBoard || !wonderSide) return;
    const pts = boardStagePoints[wonderBoard][wonderSide];
    const current = [...boardStages];
    while (current.length < pts.length) current.push(false);

    // Prerequisite check: earlier stages must be built
    for (let i = 0; i < stageIndex; i++) {
      if (!isStageActive(current[i], pts[i])) return;
    }

    const sanitized = rawValue.replace(/[^0-9]/g, "");
    current[stageIndex] = {
      completed: true,
      value: sanitized,
    };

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
        <div className="flex gap-2 items-end flex-wrap justify-center">
          {stagePoints.map((pointsDef, index) => {
            const isCompleted = isStageActive(current[index], pointsDef);
            const canComplete = index === 0 || isStageActive(current[index - 1], stagePoints[index - 1]);
            const lines = Array.from({ length: index + 1 }, (_, i) => (
              <div key={i} className={`w-6 h-1 rounded-full ${isCompleted ? "bg-yellow-400" : "bg-gray-400"}`} />
            ));
            
            // Custom Input Stage (e.g. Abu Simbel: buried leader points)
            if (pointsDef === "custom") {
              const customVal = typeof current[index] === "object" && current[index] !== null
                ? current[index].value
                : (typeof current[index] === "number" ? current[index].toString() : "");

              return (
                <div
                  key={index}
                  className={`min-w-[80px] p-1.5 rounded-lg border-2 flex flex-col items-center justify-between transition-all ${
                    isCompleted
                      ? "bg-yellow-50 border-yellow-400 shadow-sm"
                      : "bg-gray-50 border-gray-300 opacity-80"
                  }`}
                >
                  <div className="flex flex-col gap-0.5 items-center mb-1">{lines}</div>
                  <div className="flex items-center justify-center gap-1 w-full my-0.5">
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      disabled={!canComplete && !isCompleted}
                      placeholder="VP"
                      value={customVal}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleCustomValueChange(index, e.target.value)}
                      className={`w-11 h-6 text-center font-bold text-xs rounded border transition-all ${
                        isCompleted
                          ? "bg-white border-yellow-400 text-stone-900 focus:outline-none focus:ring-1 focus:ring-yellow-500"
                          : "bg-gray-100 border-gray-300 text-gray-400"
                      }`}
                    />
                    <span className="text-[10px] font-bold text-stone-500">VP</span>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={!canComplete && !isCompleted}
                    onClick={() => toggle(index)}
                    className={`h-5 px-2 mt-1 text-[10px] font-bold rounded ${
                      isCompleted
                        ? "bg-yellow-100 text-yellow-900 hover:bg-yellow-200 border border-yellow-300"
                        : "bg-gray-200 text-gray-700 hover:bg-gray-300 border border-gray-300"
                    }`}
                  >
                    {isCompleted ? "Built ✓" : "Build"}
                  </Button>
                </div>
              );
            }

            // Branching Stage
            if (Array.isArray(pointsDef)) {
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
