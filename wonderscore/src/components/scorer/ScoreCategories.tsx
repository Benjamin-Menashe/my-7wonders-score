"use client";
import React from "react";
import { ScoreCategory } from "@/types/game";

export interface ScoreCategoryConfig {
  key: ScoreCategory;
  name: string;
  bgColor: string;
  icon: string;
}

export const scoreCategories: ScoreCategoryConfig[] = [
  { key: "wonder", name: "Board", bgColor: "bg-[#E6CBA8]", icon: "🔶" },
  { key: "wealth", name: "Wealth", bgColor: "bg-gray-300", icon: "🪙" },
  { key: "military", name: "Military", bgColor: "bg-red-200", icon: "⚔️" },
  { key: "culture", name: "Culture", bgColor: "bg-blue-200", icon: "🏛️" },
  { key: "commerce", name: "Commerce", bgColor: "bg-yellow-200", icon: "🏺" },
  { key: "science", name: "Science", bgColor: "bg-green-200", icon: "📖" },
  { key: "guilds", name: "Guilds", bgColor: "bg-purple-200", icon: "👥" },
  { key: "debt", name: "Debt", bgColor: "bg-gray-600", icon: "⬛" },
  { key: "city", name: "City", bgColor: "bg-gray-900", icon: "🏰" },
  { key: "leaders", name: "Leaders", bgColor: "bg-white border border-black rounded-lg", icon: "👑" },
  { key: "projects", name: "Projects", bgColor: "bg-cyan-200", icon: "🏗️" },
];
