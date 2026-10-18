import { WonderBoard } from "@/types/game";

export const BOARD_LABELS: Record<WonderBoard, string> = {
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
  roma: "Roma",
  abusimbel: "Abu Simbel",
  unassigned: "Board",
};

export const ALL_BOARDS: WonderBoard[] = [
  "abusimbel", "alexandria", "babylon", "byzantium", "carthage", "ephesus", "giza",
  "greatwall", "halicarnassus", "olympia", "petra", "rhodes", "roma", "ur",
];
