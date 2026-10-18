import { ScoreCategory } from "@/types/game";

export const calculateTotalScore = (
  scores: Record<ScoreCategory, number> | {}
): number => {
  if (!scores || Object.keys(scores).length === 0) return 0;
  const typedScores = scores as Record<ScoreCategory, number>;
  return Object.values(typedScores).reduce(
    (total, score) => total + (score || 0),
    0
  );
};

export const createDefaultScores = (): Record<ScoreCategory, number> => ({
  wonder: 0,
  wealth: 0,
  military: 0,
  culture: 0,
  commerce: 0,
  science: 0,
  guilds: 0,
  projects: 0,
  debt: 0,
  city: 0,
  leaders: 0,
});
