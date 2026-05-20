import { WonderBoardType } from "@/types/game";

export const BOARD_LABELS: Record<WonderBoardType, string> = {
  alexandria: "Alexandria",
  babylon: "Babylon",
  ephesus: "Ephesos",
  giza: "Gizah",
  halicarnassus: "Halikarnassos",
  olympia: "Olympia",
  rhodes: "Rhodos",
  byzantium: "Byzantium",
  petra: "Petra",
  greatwall: "Great Wall",
  carthage: "Carthage",
  ur: "Ur",
  unassigned: "Board",
};

export const ALL_BOARDS: WonderBoardType[] = [
  "alexandria", "babylon", "byzantium", "carthage", "ephesus", "giza",
  "greatwall", "halicarnassus", "olympia", "petra", "rhodes", "ur",
];
