"use client";
import React from "react";
import { ScoreCategory, WonderBoard, WonderSide } from "@/types/game";
import { WealthDetails } from "./category-details/WealthDetails";
import { MilitaryDetails } from "./category-details/MilitaryDetails";
import { DebtDetails } from "./category-details/DebtDetails";
import { ScienceDetails } from "./category-details/ScienceDetails";
import { CultureDetails } from "./category-details/CultureDetails";
import { CommerceDetails } from "./category-details/CommerceDetails";
import { WonderBoardDetails } from "./category-details/WonderBoardDetails";
import { GuildsDetails } from "./category-details/GuildsDetails";
import { CityDetails } from "./category-details/CityDetails";
import { ProjectsDetails } from "./category-details/ProjectsDetails";
import { LeadersDetails } from "./category-details/LeadersDetails";
import { 
  CoinTokens, MilitaryTokens, DebtTokens, ScienceSymbols, 
  CultureCard, CommerceCard, GuildsCard, CityCard, ProjectCard, LeaderCard 
} from "@/types/scoring";

interface CategoryDetailsProps {
  category: ScoreCategory;
  onScoreChange: (score: number) => void;
  coinTokens?: CoinTokens;
  onCoinTokensChange?: (tokens: CoinTokens) => void;
  militaryTokens?: MilitaryTokens;
  onMilitaryTokensChange?: (tokens: MilitaryTokens) => void;
  debtTokens?: DebtTokens;
  onDebtTokensChange?: (tokens: DebtTokens) => void;
  scienceSymbols?: ScienceSymbols;
  onScienceSymbolsChange?: (symbols: ScienceSymbols) => void;
  cultureCards?: CultureCard[];
  onCultureCardsChange?: (cards: CultureCard[]) => void;
  wonderBoard?: WonderBoard;
  wonderSide?: WonderSide;
  boardStages?: any[];
  onBoardStagesChange?: (stages: any[]) => void;
  commerceCards?: CommerceCard[];
  onCommerceCardsChange?: (cards: CommerceCard[]) => void;
  guildsCards?: GuildsCard[];
  onGuildsCardsChange?: (cards: GuildsCard[]) => void;
  cityCards?: CityCard[];
  onCityCardsChange?: (cards: CityCard[]) => void;
  projectsCards?: ProjectCard[];
  onProjectsCardsChange?: (cards: ProjectCard[]) => void;
  leadersCards?: LeaderCard[];
  onLeadersCardsChange?: (cards: LeaderCard[]) => void;
}

export const CategoryDetails: React.FC<CategoryDetailsProps> = ({
  category, onScoreChange,
  coinTokens = { one: 0, three: 0, six: 0 }, onCoinTokensChange,
  militaryTokens = { minusOne: 0, one: 0, three: 0, five: 0 }, onMilitaryTokensChange,
  debtTokens = { one: 0, two: 0, three: 0, five: 0 }, onDebtTokensChange,
  scienceSymbols = { gear: 0, tablet: 0, compass: 0, wild: 0 }, onScienceSymbolsChange,
  cultureCards = [], onCultureCardsChange,
  wonderBoard = "alexandria", wonderSide = "day",
  boardStages = [], onBoardStagesChange,
  commerceCards = [], onCommerceCardsChange,
  guildsCards = [], onGuildsCardsChange,
  cityCards = [], onCityCardsChange,
  projectsCards = [], onProjectsCardsChange,
  leadersCards = [], onLeadersCardsChange,
}) => {
  switch (category) {
    case "wealth": return <WealthDetails coinTokens={coinTokens} onCoinTokensChange={onCoinTokensChange!} onScoreChange={onScoreChange} />;
    case "military": return <MilitaryDetails militaryTokens={militaryTokens} onMilitaryTokensChange={onMilitaryTokensChange!} onScoreChange={onScoreChange} />;
    case "science": return <ScienceDetails scienceSymbols={scienceSymbols} onScienceSymbolsChange={onScienceSymbolsChange!} onScoreChange={onScoreChange} />;
    case "culture": return <CultureDetails cultureCards={cultureCards} onCultureCardsChange={onCultureCardsChange!} onScoreChange={onScoreChange} />;
    case "wonder": return <WonderBoardDetails wonderBoard={wonderBoard} wonderSide={wonderSide} boardStages={boardStages} onBoardStagesChange={onBoardStagesChange!} onScoreChange={onScoreChange} />;
    case "commerce": return <CommerceDetails commerceCards={commerceCards} onCommerceCardsChange={onCommerceCardsChange!} onScoreChange={onScoreChange} />;
    case "guilds": return <GuildsDetails guildsCards={guildsCards} onGuildsCardsChange={onGuildsCardsChange!} onScoreChange={onScoreChange} />;
    case "projects": return <ProjectsDetails projectsCards={projectsCards} onProjectsCardsChange={onProjectsCardsChange!} onScoreChange={onScoreChange} />;
    case "debt": return <DebtDetails debtTokens={debtTokens} onDebtTokensChange={onDebtTokensChange!} onScoreChange={onScoreChange} />;
    case "city": return <CityDetails cityCards={cityCards} onCityCardsChange={onCityCardsChange!} onScoreChange={onScoreChange} />;
    case "leaders": return <LeadersDetails leadersCards={leadersCards} onLeadersCardsChange={onLeadersCardsChange!} onScoreChange={onScoreChange} />;
    default: return <div className="p-3 bg-white border-t"><p className="text-sm text-gray-600 text-center">Enter individual victory point components</p></div>;
  }
};
