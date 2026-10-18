export type WonderBoard =
  | "alexandria"
  | "babylon"
  | "ephesus"
  | "giza"
  | "halicarnassus"
  | "olympia"
  | "rhodes"
  | "byzantium"
  | "petra"
  | "greatwall"
  | "carthage"
  | "ur"
  | "roma"
  | "unassigned";

export type WonderSide = "day" | "night";

export type ScoreCategory =
  | "wonder"
  | "wealth"
  | "military"
  | "culture"
  | "commerce"
  | "science"
  | "guilds"
  | "debt"
  | "city"
  | "projects"
  | "leaders";

export interface Player {
  id: string;
  name: string;
  wonderBoard: WonderBoard;
  wonderSide: WonderSide;
}

export interface Score {
  playerId: string;
  category: ScoreCategory;
  value: number;
}
