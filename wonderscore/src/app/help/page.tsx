"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  BookOpen, LayoutGrid, Link2, ChevronRight,
  Users, Sparkles, ChevronDown, Info, Search, HelpCircle, ArrowUp, Crown
} from "lucide-react";
import Header from "@/components/layout/Header";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import { rulesData } from "@/data/rules";
import { ageCardsEffects, leaderCardsEffects, wonderStagesEffects, edificesEffects } from "@/data/effects";
import { baseCards, guildCards, cityCards, leaderCards } from "@/data/cards";
import { chainsData } from "@/data/chains";
import { cardImagesData } from "@/data/cardImages";
import { cardCostsData } from "@/data/cardCosts";

const getImageExt = (name: string) => {
  const normalized = name.toUpperCase();
  const webps = [
    "1VP", "2VP", "3VP", "4VP", "5VP", "6VP", "7VP", "8VP",
    "CLAY", "CLOTH", "COMPASS", "GEAR", "GLASS", "ORE", "PAPYRUS", "SHIELD", "STONE", "TABLET", "WOOD",
    "COIN-1", "COIN-2", "COIN-3", "COIN-4", "COIN-5", "COIN-6", "COIN-A"
  ];
  return webps.includes(normalized) ? "webp" : "png";
};

const getNormalizedImageName = (name: string) => {
  if (name.toLowerCase().endsWith("vp")) {
    return name.slice(0, -2) + "VP";
  }
  if (name.toUpperCase().startsWith("COIN-")) {
    return "Coin-" + name.slice(5).toUpperCase();
  }
  if (name.includes("_")) {
    return name;
  }
  if (name.length > 0) {
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  }
  return name;
};

const renderSingleImageItem = (itemStr: string, alt: string, key?: number | string, imgClass = "h-4 sm:h-5 w-auto object-contain shrink-0") => {
  const trimmed = itemStr.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("/") || trimmed.match(/\.(png|webp|jpg|jpeg)$/i)) {
    const src = trimmed.startsWith("/") ? trimmed : `/cards-help-images/${trimmed}`;
    return <img key={key} src={src} alt={alt} className={imgClass} />;
  }
  const p = getNormalizedImageName(trimmed);
  return <img key={key} src={`/cards-help-images/${p}.${getImageExt(p)}`} alt={alt} className={imgClass} />;
};

const renderCardImages = (cardName: string, imgClass = "h-4 sm:h-5 w-auto object-contain shrink-0") => {
  const imageVal = cardImagesData[cardName];
  if (!imageVal) return null;

  // Handle array of images (up to 5 items side by side)
  if (Array.isArray(imageVal)) {
    const active = imageVal.filter(s => s && typeof s === "string" && s.trim());
    if (active.length === 0) return null;
    return (
      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        {active.map((item, idx) => renderSingleImageItem(item, `${cardName}-${idx}`, idx, imgClass))}
      </div>
    );
  }

  const imageStr = imageVal;
  if (!imageStr || !imageStr.trim()) return null;
  
  // Direct path or extension
  if (imageStr.startsWith("/") || imageStr.match(/\.(png|webp|jpg|jpeg)$/i)) {
    const src = imageStr.startsWith("/") ? imageStr : `/cards-help-images/${imageStr}`;
    return (
      <img src={src} alt={cardName} className={imgClass} />
    );
  }

  const isSlash = imageStr.includes("/");
  const isComma = imageStr.includes(",");
  
  if (isSlash) {
    const parts = imageStr.split("/").map(s => s.trim()).filter(Boolean);
    return (
      <div className="flex items-center gap-1">
        {parts.map((p, i) => (
          <div key={i} className="flex items-center gap-1">
            {renderSingleImageItem(p, p, i, imgClass)}
            {i < parts.length - 1 && <span className="text-[10px] sm:text-xs font-bold text-stone-500/70">/</span>}
          </div>
        ))}
      </div>
    );
  } else if (isComma) {
    const parts = imageStr.split(",").map(s => s.trim()).filter(Boolean);
    return (
      <div className="flex items-center gap-1.5 flex-wrap justify-center">
        {parts.map((p, i) => renderSingleImageItem(p, p, i, imgClass))}
      </div>
    );
  } else {
    return renderSingleImageItem(imageStr, cardName, undefined, imgClass);
  }
};

const getCategoryBadgeStyle = (category: string) => {
  switch (category) {
    case "Age Card":
      return "bg-blue-50 text-blue-700 border-blue-200";
    case "Leader":
      return "bg-amber-50 text-amber-800 border-amber-200";
    case "Board":
      return "bg-stone-100 text-stone-700 border-stone-200";
    case "Project":
      return "bg-emerald-50 text-emerald-700 border-emerald-200";
    default:
      return "bg-stone-100 text-stone-600 border-stone-200";
  }
};

const renderHighlightedName = (name: string, query: string) => {
  const q = query.trim().toLowerCase();
  if (!q) return name;
  const lowerName = name.toLowerCase();
  const index = lowerName.indexOf(q);
  if (index === -1) return name;
  const before = name.slice(0, index);
  const match = name.slice(index, index + q.length);
  const after = name.slice(index + q.length);
  return (
    <span>
      {before}
      <span className="font-bold text-amber-700 underline decoration-amber-500/40">{match}</span>
      {after}
    </span>
  );
};

const normalizeGreek = (str: string) =>
  str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();

export const EXPANSION_GUILD_ALIASES: Record<string, { primary: string; aliases: string[] }> = {
  "Gamers Guild": {
    primary: "Ἡ τῶν παιζόντων ἑταιρία",
    aliases: [
      "Ἡ τῶν παιζόντων ἑταιρία",
      "Ἡ ΤΩΝ ΠΑΙΖΟΝΤΩΝ ἙΤΑΙΡΊΑ",
      "Η ΤΩΝ ΠΑΙΖΟΝΤΩΝ ΕΤΑΙΡΙΑ",
      "των παιζοντων εταιρια",
      "παιζοντων",
      "παιζόντων",
      "εταιρια",
      "ἑταιρία",
      "paizonton",
      "hetairia",
      "etairia",
    ],
  },
  "Forgers Guild": {
    primary: "Societas Adulteratarum Monetae",
    aliases: [
      "Societas Adulteratarum Monetae",
      "societas adulteratarum monetae",
      "adulteratarum",
      "monetae",
      "forger's guild",
      "forgers guild",
      "counterfeiters guild",
    ],
  },
  "Shadow Guild": {
    primary: "Societas Umbrarum",
    aliases: [
      "Societas Umbrarum",
      "societas umbrarum",
      "umbrarum",
      "shadow guild",
      "guild of shadows",
    ],
  },
  "Architects Guild": {
    primary: "Ἡ τῶν ἀρχιτεκτόνων ἑταιρία",
    aliases: [
      "Ἡ τῶν ἀρχιτεκτόνων ἑταιρία",
      "Ἡ ΤΩΝ ἈΡΧΙΤΕΚΤΟΝΩΝ ἙΤΑΙΡΊΑ",
      "Η ΤΩΝ ΑΡΧΙΤΕΚΤΟΝΩΝ ΕΤΑΙΡΙΑ",
      "των αρχιτεκτονων εταιρια",
      "αρχιτεκτονων",
      "ἀρχιτεκτόνων",
      "αρχιτεκτόνων",
      "architektonon",
      "architekton",
      "architecti",
      "architects guild",
      "architect's guild",
    ],
  },
  "Mourners Guild": {
    primary: "Societas Prafaecarum",
    aliases: [
      "Societas Prafaecarum",
      "Societas Praeficarum",
      "societas prafaecarum",
      "societas praeficarum",
      "prafaecarum",
      "praeficarum",
      "praeficae",
      "mourners guild",
      "mourner's guild",
    ],
  },
};

type EffectCardColor =
  | "brown"
  | "gray"
  | "blue"
  | "yellow"
  | "green"
  | "red"
  | "purple"
  | "black"
  | "leader";

const EFFECT_CARD_COLORS: {
  id: EffectCardColor;
  label: string;
  swatchClass: string;
  activeRingClass: string;
  checkClass: string;
}[] = [
  { id: "brown", label: "Brown", swatchClass: "bg-[#8D5B34] border-[#6E4423]", activeRingClass: "ring-[#5D4037]", checkClass: "text-white" },
  { id: "gray", label: "Gray", swatchClass: "bg-gray-400 border-gray-500", activeRingClass: "ring-gray-700", checkClass: "text-white" },
  { id: "blue", label: "Blue", swatchClass: "bg-blue-500 border-blue-600", activeRingClass: "ring-blue-700", checkClass: "text-white" },
  { id: "yellow", label: "Yellow", swatchClass: "bg-yellow-400 border-yellow-500", activeRingClass: "ring-yellow-600", checkClass: "text-stone-900" },
  { id: "green", label: "Green", swatchClass: "bg-green-500 border-green-600", activeRingClass: "ring-green-700", checkClass: "text-white" },
  { id: "red", label: "Red", swatchClass: "bg-red-500 border-red-600", activeRingClass: "ring-red-700", checkClass: "text-white" },
  { id: "purple", label: "Purple", swatchClass: "bg-purple-600 border-purple-700", activeRingClass: "ring-purple-800", checkClass: "text-white" },
  { id: "black", label: "Black", swatchClass: "bg-slate-900 border-slate-700", activeRingClass: "ring-slate-900", checkClass: "text-white" },
  { id: "leader", label: "White (Leaders)", swatchClass: "bg-[#FAF8F2] border-stone-400", activeRingClass: "ring-stone-700", checkClass: "text-stone-800" },
];

const CARD_NAME_TO_COLOR: Record<string, string> = (() => {
  const map: Record<string, string> = {
    Bazaar: "yellow",
    "Trading Post": "yellow",
  };
  for (const card of [...baseCards, ...guildCards, ...cityCards]) {
    map[card.name] = card.type;
  }
  return map;
})();

export default function HelpPage() {
  const [activeTab, setActiveTab] = useState("effects");
  const [playerCount, setPlayerCount] = useState(3);
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [effectsSearchQuery, setEffectsSearchQuery] = useState("");
  const [selectedEffectColor, setSelectedEffectColor] = useState<EffectCardColor | null>(null);
  const [cardsSearchQuery, setCardsSearchQuery] = useState("");
  const [isAutocompleteOpen, setIsAutocompleteOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const effectsInputRef = useRef<HTMLInputElement>(null);
  const [openSubsections, setOpenSubsections] = useState<Record<string, boolean>>({});
  const [openAges, setOpenAges] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: true });
  const [openCityAges, setOpenCityAges] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: true });
  const [openGuilds, setOpenGuilds] = useState(true);
  const [openLeaders, setOpenLeaders] = useState(true);
  const [openCardCosts, setOpenCardCosts] = useState<Record<string, boolean>>({});
  const [mounted, setMounted] = useState(false);

  const toggleCardCost = (cardKey: string) => {
    setOpenCardCosts(prev => ({
      ...prev,
      [cardKey]: !prev[cardKey]
    }));
  };

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    setMounted(true);
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const cardsByAge = useMemo(() => {
    const activeCards = baseCards.map(c => {
      const copies = c.counts.filter(req => req <= playerCount).length;
      return { ...c, copies };
    }).filter(c => c.copies > 0);

    return {
      1: activeCards.filter(c => c.age === 1),
      2: activeCards.filter(c => c.age === 2),
      3: activeCards.filter(c => c.age === 3)
    };
  }, [playerCount]);

  const cityCardsByAge = useMemo(() => ({
    1: cityCards.filter(c => c.age === 1),
    2: cityCards.filter(c => c.age === 2),
    3: cityCards.filter(c => c.age === 3)
  }), []);

  const searchedBaseCardsByAge = useMemo(() => {
    const q = cardsSearchQuery.trim().toLowerCase();
    if (!q) return cardsByAge;
    return {
      1: cardsByAge[1].filter(c => c.name.toLowerCase().includes(q)),
      2: cardsByAge[2].filter(c => c.name.toLowerCase().includes(q)),
      3: cardsByAge[3].filter(c => c.name.toLowerCase().includes(q)),
    };
  }, [cardsByAge, cardsSearchQuery]);

  const searchedGuildCards = useMemo(() => {
    const q = cardsSearchQuery.trim().toLowerCase();
    if (!q) return guildCards;
    const qNorm = normalizeGreek(q);
    return guildCards.filter(c => {
      if (c.name.toLowerCase().includes(q) || normalizeGreek(c.name).includes(qNorm)) return true;
      const aliasData = EXPANSION_GUILD_ALIASES[c.name];
      if (aliasData) {
        if (aliasData.primary.toLowerCase().includes(q) || normalizeGreek(aliasData.primary).includes(qNorm)) return true;
        if (aliasData.aliases.some(a => a.toLowerCase().includes(q) || normalizeGreek(a).includes(qNorm))) return true;
      }
      return false;
    });
  }, [cardsSearchQuery]);

  const searchedCityCardsByAge = useMemo(() => {
    const q = cardsSearchQuery.trim().toLowerCase();
    if (!q) return cityCardsByAge;
    return {
      1: cityCardsByAge[1].filter(c => c.name.toLowerCase().includes(q)),
      2: cityCardsByAge[2].filter(c => c.name.toLowerCase().includes(q)),
      3: cityCardsByAge[3].filter(c => c.name.toLowerCase().includes(q)),
    };
  }, [cityCardsByAge, cardsSearchQuery]);

  const cardListLeaders = useMemo(() => {
    const q = cardsSearchQuery.trim().toLowerCase();
    if (!q) return leaderCards;
    return leaderCards.filter(c => c.name.toLowerCase().includes(q));
  }, [cardsSearchQuery]);

  const totalCardsMatches = useMemo(() => {
    if (!cardsSearchQuery.trim()) return null;
    return (
      searchedBaseCardsByAge[1].length +
      searchedBaseCardsByAge[2].length +
      searchedBaseCardsByAge[3].length +
      searchedGuildCards.length +
      searchedCityCardsByAge[1].length +
      searchedCityCardsByAge[2].length +
      searchedCityCardsByAge[3].length +
      cardListLeaders.length
    );
  }, [searchedBaseCardsByAge, searchedGuildCards, searchedCityCardsByAge, cardListLeaders, cardsSearchQuery]);

  const jumpToCardsSection = (id: string) => {
    if (id === "cards-base-ages") {
      setOpenAges({ 1: true, 2: true, 3: true });
    } else if (id === "cards-guilds") {
      setOpenGuilds(true);
    } else if (id === "cards-cities") {
      setOpenCityAges({ 1: true, 2: true, 3: true });
    } else if (id === "cards-leaders") {
      setOpenLeaders(true);
    }
    setTimeout(() => {
      scrollToSection(id);
    }, 50);
  };

  useEffect(() => {
    if (cardsSearchQuery.trim()) {
      setOpenAges({ 1: true, 2: true, 3: true });
      setOpenGuilds(true);
      setOpenCityAges({ 1: true, 2: true, 3: true });
      setOpenLeaders(true);
    }
  }, [cardsSearchQuery]);

  const baseRules = rulesData.find(r => r.id === "base")!;
  const leadersRules = rulesData.find(r => r.id === "leaders")!;
  const citiesRules = rulesData.find(r => r.id === "cities")!;
  const edificesRules = rulesData.find(r => r.id === "edifices")!;
  const teamRules = rulesData.find(r => r.id === "team")!;
  const houseRules = rulesData.find(r => r.id === "house-rules");
  const allRuleSections = useMemo(() => [baseRules, leadersRules, citiesRules, edificesRules, teamRules, houseRules].filter(Boolean) as typeof rulesData, [baseRules, leadersRules, citiesRules, edificesRules, teamRules, houseRules]);

  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      const autoOpen: Record<string, boolean> = {};
      allRuleSections.forEach(section => {
        section.subsections.forEach(sub => {
          const inTitle = sub.title.toLowerCase().includes(query);
          const inContent = sub.content.some(para => para.toLowerCase().includes(query));
          if (inTitle || inContent) {
            autoOpen[sub.id] = true;
          }
        });
      });
      setOpenSubsections(prev => ({ ...prev, ...autoOpen }));
    }
  }, [searchQuery, allRuleSections]);

  const filteredAgeCards = useMemo(() => {
    if (selectedEffectColor === "leader") return [];
    let list = ageCardsEffects;
    if (selectedEffectColor) {
      list = list.filter(e => e.sources?.some(s => CARD_NAME_TO_COLOR[s] === selectedEffectColor));
    }
    const q = effectsSearchQuery.trim().toLowerCase();
    if (!q) return list;
    const qNorm = normalizeGreek(q);
    return list.filter(e => e.sources?.some(s => {
      const sLower = s.toLowerCase();
      const sNorm = normalizeGreek(s);
      if (sLower.includes(q) || q.includes(sLower) || sNorm.includes(qNorm) || qNorm.includes(sNorm)) return true;
      const aliasData = EXPANSION_GUILD_ALIASES[s];
      if (aliasData) {
        const primLower = aliasData.primary.toLowerCase();
        const primNorm = normalizeGreek(aliasData.primary);
        if (primLower.includes(q) || q.includes(primLower) || primNorm.includes(qNorm) || qNorm.includes(primNorm)) return true;
        if (aliasData.aliases.some(a => {
          const aLower = a.toLowerCase();
          const aNorm = normalizeGreek(a);
          return aLower.includes(q) || q.includes(aLower) || aNorm.includes(qNorm) || qNorm.includes(aNorm);
        })) return true;
      }
      return false;
    }));
  }, [effectsSearchQuery, selectedEffectColor]);

  const filteredLeaderCards = useMemo(() => {
    if (selectedEffectColor && selectedEffectColor !== "leader") return [];
    const q = effectsSearchQuery.trim().toLowerCase();
    if (!q) return leaderCardsEffects;
    return leaderCardsEffects.filter(e => e.sources?.some(s => s.toLowerCase().includes(q)));
  }, [effectsSearchQuery, selectedEffectColor]);

  const filteredWonderStages = useMemo(() => {
    if (selectedEffectColor) return [];
    const q = effectsSearchQuery.trim().toLowerCase();
    if (!q) return wonderStagesEffects;
    return wonderStagesEffects.filter(e => e.sources?.some(s => s.toLowerCase().includes(q)));
  }, [effectsSearchQuery, selectedEffectColor]);

  const filteredEdifices = useMemo(() => {
    if (selectedEffectColor) return [];
    const q = effectsSearchQuery.trim().toLowerCase();
    if (!q) return edificesEffects;
    return edificesEffects.filter(e => e.sources?.some(s => s.toLowerCase().includes(q)) || "edifices".includes(q) || "projects".includes(q));
  }, [effectsSearchQuery, selectedEffectColor]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setIsAutocompleteOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const allEffectSources = useMemo(() => {
    const map = new Map<string, string>();

    ageCardsEffects.forEach(e => {
      e.sources?.forEach(s => {
        if (!map.has(s)) map.set(s, "Age Card");
        const aliasData = EXPANSION_GUILD_ALIASES[s];
        if (aliasData) {
          const aliasLabel = `${s} (${aliasData.primary})`;
          if (!map.has(aliasLabel)) map.set(aliasLabel, "Age Card");
        }
      });
    });
    leaderCardsEffects.forEach(e => {
      e.sources?.forEach(s => {
        if (!map.has(s)) map.set(s, "Leader");
      });
    });
    wonderStagesEffects.forEach(e => {
      e.sources?.forEach(s => {
        if (!map.has(s)) map.set(s, "Board");
      });
    });
    edificesEffects.forEach(e => {
      e.sources?.forEach(s => {
        if (!map.has(s)) map.set(s, "Project");
      });
    });

    return Array.from(map.entries()).map(([name, category]) => ({ name, category }));
  }, []);

  const autocompleteSuggestions = useMemo(() => {
    const q = effectsSearchQuery.trim().toLowerCase();
    if (!q) return [];
    const qNorm = normalizeGreek(q);

    const exact = allEffectSources.find(s => s.name.toLowerCase() === q);
    if (exact && effectsSearchQuery === exact.name) {
      return [];
    }

    const matches = allEffectSources.filter(item => {
      if (item.name.toLowerCase().includes(q) || normalizeGreek(item.name).includes(qNorm)) return true;
      const baseName = item.name.split(" (")[0];
      const aliasData = EXPANSION_GUILD_ALIASES[baseName];
      if (aliasData && aliasData.aliases.some(a => a.toLowerCase().includes(q) || normalizeGreek(a).includes(qNorm))) {
        return true;
      }
      return false;
    });
    matches.sort((a, b) => {
      const aStarts = a.name.toLowerCase().startsWith(q);
      const bStarts = b.name.toLowerCase().startsWith(q);
      if (aStarts && !bStarts) return -1;
      if (!aStarts && bStarts) return 1;
      return a.name.localeCompare(b.name);
    });

    return matches.slice(0, 8);
  }, [effectsSearchQuery, allEffectSources]);

  const handleSelectSuggestion = (item: { name: string; category: string }) => {
    setEffectsSearchQuery(item.name);
    setSelectedEffectColor(null);
    setIsAutocompleteOpen(false);
    effectsInputRef.current?.blur();
    if (typeof document !== "undefined" && document.activeElement instanceof HTMLElement) {
      document.activeElement.blur();
    }

    const sectionIdMap: Record<string, string> = {
      "Age Card": "age-cards",
      "Leader": "leader-cards",
      "Board": "board-stages",
      "Project": "projects",
    };
    const targetId = sectionIdMap[item.category];
    if (targetId) {
      setTimeout(() => {
        scrollToSection(targetId);
      }, 50);
    }
  };

  const handleJumpToEffectSection = (sectionId: string) => {
    const hidesSection =
      ((sectionId === "board-stages" || sectionId === "projects") && selectedEffectColor !== null) ||
      (sectionId === "leader-cards" && selectedEffectColor !== null && selectedEffectColor !== "leader") ||
      (sectionId === "age-cards" && selectedEffectColor === "leader");
    if (hidesSection) {
      setSelectedEffectColor(null);
      setTimeout(() => scrollToSection(sectionId), 50);
      return;
    }
    scrollToSection(sectionId);
  };

  if (!mounted) return null;

  const getCardColor = (cardName: string) => {
    if (!cardName) return "default";
    if (cardName === "Trading Post") return "yellow";
    const card = baseCards.find(c => c.name === cardName);
    return card ? card.type : "default";
  };

  const getTypeColor = (type: string) => {
    switch(type) {
      case "brown": return "bg-[#E6CBA8] border-[#D8BA96] text-[#5C4033]";
      case "gray": return "bg-gray-300 border-gray-400 text-gray-900 shadow-sm";
      case "blue": return "bg-blue-200 border-blue-300 text-blue-900 shadow-sm";
      case "yellow": return "bg-yellow-200 border-yellow-300 text-yellow-900 shadow-sm";
      case "green": return "bg-green-200 border-green-300 text-green-900 shadow-sm";
      case "red": return "bg-red-200 border-red-300 text-red-900 shadow-sm";
      case "purple": return "bg-purple-200 border-purple-300 text-purple-900 shadow-sm";
      case "black": return "bg-slate-900 border-slate-700 text-slate-100 shadow-sm";
      case "leader": return "bg-[#F7F5EE] border-[#E0DBCF] text-[#2D2A26] shadow-sm";
      default: return "bg-stone-50 border-stone-200 text-stone-600 shadow-sm";
    }
  };

  const getBgTextColor = (type: string) => {
    switch(type) {
      case "brown": return "bg-[#E6CBA8] text-[#5C4033]";
      case "gray": return "bg-gray-300 text-gray-900";
      case "blue": return "bg-blue-200 text-blue-900";
      case "yellow": return "bg-yellow-200 text-yellow-900";
      case "green": return "bg-green-200 text-green-900";
      case "red": return "bg-red-200 text-red-900";
      case "purple": return "bg-purple-200 text-purple-900";
      case "black": return "bg-gray-900 text-white";
      case "leader": return "bg-[#F7F5EE] text-[#2D2A26]";
      default: return "bg-stone-50 text-stone-600";
    }
  };

  const getCardHexColor = (type: string) => {
    switch(type) {
      case "brown": return "#E6CBA8";
      case "gray": return "#D1D5DB";
      case "blue": return "#BFDBFE";
      case "yellow": return "#FEF08A";
      case "green": return "#BBF7D0";
      case "red": return "#FECACA";
      case "purple": return "#E9D5FF";
      case "black": return "#111827";
      case "leader": return "#F7F5EE";
      default: return "transparent";
    }
  };

  const getTextColor = (type: string) => {
    switch(type) {
      case "brown": return "text-[#5C4033]";
      case "gray": return "text-gray-900";
      case "blue": return "text-blue-900";
      case "yellow": return "text-yellow-900";
      case "green": return "text-green-900";
      case "red": return "text-red-900";
      case "purple": return "text-purple-900";
      case "black": return "text-white";
      case "leader": return "text-[#2D2A26]";
      default: return "text-stone-600";
    }
  };

  const getRowBackgroundStyle = (chain: any) => {
    const hex1 = getCardHexColor(getCardColor(chain.age1));
    const hex2 = getCardHexColor(getCardColor(chain.age2));
    const hex3 = getCardHexColor(getCardColor(chain.age3));

    const h1 = hex1 === "transparent" ? "#ffffff" : hex1;
    const h2 = hex2 === "transparent" ? "#ffffff" : hex2;
    const h3 = hex3 === "transparent" ? "#ffffff" : hex3;

    if (chain.age1 && !chain.age2 && chain.age3) {
      return {
        background: `linear-gradient(to right, ${h1} 0%, ${h1} 50%, ${h3} 50%, ${h3} 100%)`
      };
    }

    return {
      background: `linear-gradient(to right, ${h1} 0%, ${h1} 31%, ${h2} 31%, ${h2} 69%, ${h3} 69%, ${h3} 100%)`
    };
  };

  const filterSubsections = (subsections: any[]) => {
    const query = searchQuery.trim().toLowerCase();
    if (!query) return subsections;
    return subsections.filter(sub => {
      const inTitle = sub.title.toLowerCase().includes(query);
      const inContent = sub.content.some((para: string) => para.toLowerCase().includes(query));
      return inTitle || inContent;
    });
  };

  const formatText = (text: string) => {
    if (!text) return "";
    
    const query = searchQuery.trim();
    let elements: React.ReactNode[] = [text];

    if (query && query.length >= 2) {
      const regex = new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
      elements = elements.flatMap(el => {
        if (typeof el !== 'string') return el;
        const parts = el.split(regex);
        return parts.map((part, index) => {
          if (index % 2 === 1) {
            return (
              <mark key={`highlight-${index}`} className="bg-yellow-200 text-stone-900 rounded px-0.5 font-bold shadow-sm border-b border-yellow-300">
                {part}
              </mark>
            );
          }
          return part;
        });
      });
    }

    elements = elements.flatMap((el, idx1) => {
      if (typeof el !== 'string') return el;
      const parts = el.split(/\*\*([^*]+)\*\*/g);
      return parts.map((part, idx2) => {
        if (idx2 % 2 === 1) {
          if (query && query.length >= 2) {
            const boldRegex = new RegExp(`(${query.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
            const boldParts = part.split(boldRegex);
            const boldSubElements = boldParts.map((bp, bpIdx) => {
              if (bpIdx % 2 === 1) {
                return (
                  <mark key={`bold-highlight-${idx1}-${idx2}-${bpIdx}`} className="bg-yellow-200 text-stone-950 rounded px-0.5 font-black shadow-sm border-b border-yellow-300">
                    {bp}
                  </mark>
                );
              }
              return bp;
            });
            return <strong key={`bold-${idx1}-${idx2}`} className="font-extrabold text-stone-900">{boldSubElements}</strong>;
          }
          return <strong key={`bold-${idx1}-${idx2}`} className="font-extrabold text-stone-900">{part}</strong>;
        }
        return part;
      });
    });

    return elements;
  };

  const renderParagraph = (paragraph: string, idx: number) => {
    const trimmed = paragraph.trim();
    if (!trimmed) return null;

    // Check for nested sub-bullets (starts with "  - " or "- ")
    const subMatch = paragraph.match(/^\s*[-\u2013\u2014]\s+(.*)/);
    if (subMatch) {
      return (
        <div key={idx} className="flex gap-2 text-stone-600 pl-8 py-0.5 leading-relaxed text-sm">
          <span className="text-amber-500 font-bold shrink-0 mt-1">&#9642;</span>
          <span className="flex-1">{formatText(subMatch[1])}</span>
        </div>
      );
    }

    // Check for bullet points (starts with "•")
    if (trimmed.startsWith("•")) {
      const bulletContent = trimmed.substring(1).trim();
      return (
        <div key={idx} className="flex gap-2 text-stone-700 pl-4 py-1 leading-relaxed text-[15px]">
          <span className="text-amber-600 font-bold shrink-0 mt-0.5">•</span>
          <span className="flex-1">{formatText(bulletContent)}</span>
        </div>
      );
    }

    // Check for numbered items (e.g. "1. ")
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      const num = numMatch[1];
      const rest = numMatch[2];
      return (
        <div key={idx} className="flex gap-3 text-stone-700 pl-2 py-1.5 leading-relaxed text-[15px] items-start">
          <span className="bg-amber-100 text-amber-800 font-black rounded-full w-6 h-6 flex items-center justify-center text-xs shrink-0 mt-0.5 shadow-sm border border-amber-200">{num}</span>
          <span className="flex-1 pt-0.5">{formatText(rest)}</span>
        </div>
      );
    }

    // Check for callouts: Note, Important, Reminder, Clarification, Example, Definitions, Restrictions, Neighbors, City, House Rule, Easy Mode
    const noteMatch = trimmed.match(/^(Note|Important|Reminder|Clarification|Example|Definitions|Neighbors|City|Restrictions|House Rule|House Rules|Exception|Easy Mode|Variant):\s+([\s\S]*)/i);
    if (noteMatch) {
      const type = noteMatch[1].toUpperCase();
      const rest = noteMatch[2];

      let bgColor = "bg-stone-50/70 border-stone-200 text-stone-850 shadow-sm";
      let icon = <Info className="w-5 h-5 text-stone-500 shrink-0 mt-0.5" />;

      if (type === "IMPORTANT" || type === "RESTRICTIONS") {
        bgColor = "bg-red-50/70 border-red-200 text-red-950 shadow-red-50/20";
        icon = <Info className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />;
      } else if (type === "REMINDER" || type === "EXCEPTION") {
        bgColor = "bg-amber-50/70 border-amber-200 text-amber-950 shadow-amber-50/20";
        icon = <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />;
      } else if (type === "EXAMPLE") {
        bgColor = "bg-blue-50/70 border-blue-200 text-blue-950 shadow-blue-50/20";
        icon = <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />;
      } else if (type === "CLARIFICATION") {
        bgColor = "bg-teal-50/70 border-teal-200 text-teal-950 shadow-teal-50/20";
        icon = <Info className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />;
      } else if (type === "NEIGHBORS" || type === "CITY" || type === "DEFINITIONS") {
        bgColor = "bg-purple-50/70 border-purple-200 text-purple-950 shadow-purple-50/20";
        icon = <Info className="w-5 h-5 text-purple-600 shrink-0 mt-0.5" />;
      } else if (type === "HOUSE RULE" || type === "HOUSE RULES") {
        bgColor = "bg-amber-100/70 border-amber-300 text-amber-950 shadow-amber-100/40 border-2";
        icon = <Sparkles className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />;
      } else if (type === "EASY MODE" || type === "VARIANT") {
        bgColor = "bg-emerald-50/70 border-emerald-200 text-emerald-950 shadow-emerald-50/20";
        icon = <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />;
      }

      const lines = rest.split("\n");
      const firstLine = lines[0];
      const otherLines = lines.slice(1);

      return (
        <div key={idx} className={`p-4 rounded-xl border flex gap-3 my-3 ${bgColor} backdrop-blur-sm shadow-sm transition-all duration-300 hover:shadow-md`}>
          {icon}
          <div className="flex-1 text-[14px] leading-relaxed">
            <div>
              <strong className="font-extrabold capitalize mr-1">{noteMatch[1]}:</strong>
              {formatText(firstLine)}
            </div>
            {otherLines.length > 0 && (
              <div className="mt-2 space-y-1.5 pl-2 border-l-2 border-current/20">
                {otherLines.map((line, lIdx) => (
                  <div key={lIdx} className="leading-relaxed">
                    {formatText(line)}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    // Default paragraph rendering
    return (
      <p key={idx} className="text-stone-700 leading-relaxed text-[15px]">
        {formatText(paragraph)}
      </p>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDF5F0] via-[#F8E8E0] to-[#FDF5F0] pb-12">
      <Header />

      <main className="max-w-6xl mx-auto px-4 py-6">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="w-full grid grid-cols-2 md:grid-cols-4 mb-6 bg-stone-100/50 border border-stone-200 p-1 h-auto gap-1">
            <TabsTrigger value="effects" className="flex items-center gap-2 py-3 data-[state=active]:bg-[#5D4037] data-[state=active]:text-white font-medium">
              <Sparkles className="w-4 h-4" />
              <span>Effects Dictionary</span>
            </TabsTrigger>
            <TabsTrigger value="rules" className="flex items-center gap-2 py-3 data-[state=active]:bg-[#5D4037] data-[state=active]:text-white font-medium">
              <BookOpen className="w-4 h-4" />
              <span>Rules</span>
            </TabsTrigger>
            <TabsTrigger value="chains" className="flex items-center gap-2 py-3 data-[state=active]:bg-[#5D4037] data-[state=active]:text-white font-medium">
              <Link2 className="w-4 h-4" />
              <span>Symbol Chains</span>
            </TabsTrigger>
            <TabsTrigger value="distributions" className="flex items-center gap-2 py-3 data-[state=active]:bg-[#5D4037] data-[state=active]:text-white font-medium">
              <LayoutGrid className="w-4 h-4" />
              <span>Cards</span>
            </TabsTrigger>
          </TabsList>

          {/* Rules Tab */}
          <TabsContent value="rules" className="mt-0">
            {/* Search Bar */}
            <Card className="border-stone-200 shadow-md mb-6 bg-white/80 backdrop-blur-sm overflow-hidden">
              <CardContent className="p-4 flex items-center gap-3">
                <div className="relative flex-1">
                  <Search className="w-5 h-5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search game rules... (e.g. diplomacy, setup, science, combat)"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-10 pr-4 text-sm text-stone-850 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-medium"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-400 hover:text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-full w-5 h-5 flex items-center justify-center transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex flex-col md:flex-row gap-6">
              {/* Sidebar Navigation */}
              <div className="w-full md:w-64 flex-shrink-0">
                <Card className="border-stone-200 shadow-sm sticky top-20">
                  <CardHeader className="p-4 border-b bg-stone-50">
                    <CardTitle className="text-sm font-bold text-stone-600 uppercase tracking-wider">Game Rules</CardTitle>
                  </CardHeader>
                  <CardContent className="p-2 overflow-y-auto max-h-[70vh] scrollbar-thin scrollbar-thumb-stone-200 scrollbar-track-transparent">
                    <nav className="space-y-2">
                      {allRuleSections.map((section) => {
                        const hasMatches = filterSubsections(section.subsections).length > 0;
                        const isExpanded = searchQuery.trim() 
                          ? hasMatches 
                          : expandedSection?.startsWith(section.id) || expandedSection === section.id;

                        if (searchQuery.trim() && !hasMatches) return null;

                        return (
                          <Collapsible key={section.id} open={isExpanded} onOpenChange={(isOpen) => setExpandedSection(isOpen ? section.id : null)}>
                            <CollapsibleTrigger className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-stone-100 text-stone-850 font-bold flex items-center justify-between group transition-colors">
                              <span>{section.title}</span>
                              <ChevronDown className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`} />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="pl-4 pr-2 py-1 space-y-1">
                              {filterSubsections(section.subsections).map((sub) => (
                                <button
                                  key={sub.id}
                                  className="w-full text-left px-3 py-1.5 text-xs rounded-md hover:bg-stone-50 text-stone-600 flex items-center justify-between group transition-colors"
                                  onClick={() => {
                                    setExpandedSection(sub.id);
                                    setOpenSubsections(prev => ({ ...prev, [sub.id]: true }));
                                    const el = document.getElementById(sub.id);
                                    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
                                  }}
                                >
                                  <span>{sub.title}</span>
                                  <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                </button>
                              ))}
                            </CollapsibleContent>
                          </Collapsible>
                        );
                      })}
                    </nav>
                  </CardContent>
                </Card>
              </div>

              {/* Main Content Area */}
              <div className="flex-1 space-y-8">
                
                {/* No Matches Found State */}
                {!allRuleSections.some(s => filterSubsections(s.subsections).length > 0) && (
                  <Card className="border-stone-200 shadow-lg bg-white/95 backdrop-blur-sm p-12 text-center max-w-md mx-auto my-8">
                    <HelpCircle className="w-12 h-12 text-stone-300 mx-auto mb-4 animate-bounce" />
                    <h3 className="text-lg font-bold text-stone-850 mb-2">No matching rules found</h3>
                    <p className="text-sm text-stone-500">We couldn't find any rules matching "{searchQuery}". Try searching for other terms like "combat", "science", "coins", or "diplomacy".</p>
                    <Button variant="outline" size="sm" onClick={() => setSearchQuery("")} className="mt-4">
                      Clear Search
                    </Button>
                  </Card>
                )}

                {/* Base Rules Box */}
                {filterSubsections(baseRules.subsections).length > 0 && (
                  <Card className="border-stone-200 shadow-lg bg-white/90 backdrop-blur-sm overflow-hidden" id="base">
                    <div className="h-2 bg-amber-600" />
                    <CardHeader className="bg-amber-50/50 border-b border-stone-100">
                      <CardTitle className="text-2xl font-black text-amber-900 uppercase tracking-tight">{baseRules.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {filterSubsections(baseRules.subsections).map((sub) => (
                        <section key={sub.id} id={sub.id} className="scroll-mt-24 border-b border-stone-100 last:border-0 pb-6 last:pb-0">
                          <Collapsible open={!!openSubsections[sub.id]} onOpenChange={(isOpen) => setOpenSubsections(prev => ({ ...prev, [sub.id]: isOpen }))}>
                            <CollapsibleTrigger className="w-full flex items-center justify-between py-2 text-left group">
                              <h3 className="text-xl font-bold text-stone-850 group-hover:text-amber-850 transition-colors">{sub.title}</h3>
                              <ChevronDown className={`w-5 h-5 text-stone-400 group-hover:text-amber-700 transition-transform ${openSubsections[sub.id] ? "rotate-180" : ""}`} />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-4 pt-2">
                              {sub.content.map((paragraph: string, idx: number) => renderParagraph(paragraph, idx))}
                            </CollapsibleContent>
                          </Collapsible>
                        </section>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Leaders Rules Box */}
                {leadersRules && filterSubsections(leadersRules.subsections).length > 0 && (
                  <Card className="border-amber-200/80 shadow-lg bg-white/95 backdrop-blur-sm overflow-hidden" id="leaders">
                    <div className="h-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600" />
                    <CardHeader className="bg-gradient-to-r from-amber-50 via-yellow-50/40 to-amber-50 border-b border-amber-200/60">
                      <CardTitle className="text-2xl font-black text-amber-950 uppercase tracking-tight">{leadersRules.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {filterSubsections(leadersRules.subsections).map((sub) => (
                        <section key={sub.id} id={sub.id} className="scroll-mt-24 border-b border-stone-100 last:border-0 pb-6 last:pb-0">
                          <Collapsible open={!!openSubsections[sub.id]} onOpenChange={(isOpen) => setOpenSubsections(prev => ({ ...prev, [sub.id]: isOpen }))}>
                            <CollapsibleTrigger className="w-full flex items-center justify-between py-2 text-left group">
                              <h3 className="text-xl font-bold text-stone-850 group-hover:text-amber-800 transition-colors">{sub.title}</h3>
                              <ChevronDown className={`w-5 h-5 text-stone-400 group-hover:text-amber-700 transition-transform ${openSubsections[sub.id] ? "rotate-180" : ""}`} />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-4 pt-2">
                              {sub.content.map((paragraph: string, idx: number) => renderParagraph(paragraph, idx))}
                            </CollapsibleContent>
                          </Collapsible>
                        </section>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Cities Rules Box */}
                {filterSubsections(citiesRules.subsections).length > 0 && (
                  <Card className="border-stone-200 shadow-lg bg-white/90 backdrop-blur-sm overflow-hidden" id="cities">
                    <div className="h-2 bg-stone-800" />
                    <CardHeader className="bg-stone-100 border-b border-stone-200">
                      <CardTitle className="text-2xl font-black text-stone-900 uppercase tracking-tight">{citiesRules.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {filterSubsections(citiesRules.subsections).map((sub) => (
                        <section key={sub.id} id={sub.id} className="scroll-mt-24 border-b border-stone-100 last:border-0 pb-6 last:pb-0">
                          <Collapsible open={!!openSubsections[sub.id]} onOpenChange={(isOpen) => setOpenSubsections(prev => ({ ...prev, [sub.id]: isOpen }))}>
                            <CollapsibleTrigger className="w-full flex items-center justify-between py-2 text-left group">
                              <h3 className="text-xl font-bold text-stone-850 group-hover:text-amber-855 transition-colors">{sub.title}</h3>
                              <ChevronDown className={`w-5 h-5 text-stone-400 group-hover:text-amber-700 transition-transform ${openSubsections[sub.id] ? "rotate-180" : ""}`} />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-4 pt-2">
                              {sub.content.map((paragraph: string, idx: number) => renderParagraph(paragraph, idx))}
                            </CollapsibleContent>
                          </Collapsible>
                        </section>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Edifices Rules Box */}
                {filterSubsections(edificesRules.subsections).length > 0 && (
                  <Card className="border-stone-200 shadow-lg bg-white/90 backdrop-blur-sm overflow-hidden" id="rules-edifices">
                    <div className="h-2 bg-teal-600" />
                    <CardHeader className="bg-teal-50 border-b border-teal-100">
                      <CardTitle className="text-2xl font-black text-teal-900 uppercase tracking-tight">{edificesRules.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {filterSubsections(edificesRules.subsections).map((sub) => (
                        <section key={sub.id} id={sub.id} className="scroll-mt-24 border-b border-stone-100 last:border-0 pb-6 last:pb-0">
                          <Collapsible open={!!openSubsections[sub.id]} onOpenChange={(isOpen) => setOpenSubsections(prev => ({ ...prev, [sub.id]: isOpen }))}>
                            <CollapsibleTrigger className="w-full flex items-center justify-between py-2 text-left group">
                              <h3 className="text-xl font-bold text-stone-850 group-hover:text-teal-850 transition-colors">{sub.title}</h3>
                              <ChevronDown className={`w-5 h-5 text-stone-400 group-hover:text-teal-700 transition-transform ${openSubsections[sub.id] ? "rotate-180" : ""}`} />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-4 pt-2">
                              {sub.content.map((paragraph: string, idx: number) => renderParagraph(paragraph, idx))}
                            </CollapsibleContent>
                          </Collapsible>
                        </section>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* Team Rules Box */}
                {filterSubsections(teamRules.subsections).length > 0 && (
                  <Card className="border-stone-200 shadow-lg bg-white/90 backdrop-blur-sm overflow-hidden" id="team">
                    <div className="h-2 bg-purple-600" />
                    <CardHeader className="bg-purple-50 border-b border-purple-100">
                      <CardTitle className="text-2xl font-black text-purple-900 uppercase tracking-tight">{teamRules.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {filterSubsections(teamRules.subsections).map((sub) => (
                        <section key={sub.id} id={sub.id} className="scroll-mt-24 border-b border-stone-100 last:border-0 pb-6 last:pb-0">
                          <Collapsible open={!!openSubsections[sub.id]} onOpenChange={(isOpen) => setOpenSubsections(prev => ({ ...prev, [sub.id]: isOpen }))}>
                            <CollapsibleTrigger className="w-full flex items-center justify-between py-2 text-left group">
                              <h3 className="text-xl font-bold text-stone-850 group-hover:text-purple-800 transition-colors">{sub.title}</h3>
                              <ChevronDown className={`w-5 h-5 text-stone-400 group-hover:text-purple-700 transition-transform ${openSubsections[sub.id] ? "rotate-180" : ""}`} />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-4 pt-2">
                              {sub.content.map((paragraph: string, idx: number) => renderParagraph(paragraph, idx))}
                            </CollapsibleContent>
                          </Collapsible>
                        </section>
                      ))}
                    </CardContent>
                  </Card>
                )}

                {/* House Rules & Variants Box */}
                {houseRules && filterSubsections(houseRules.subsections).length > 0 && (
                  <Card className="border-amber-200/80 shadow-lg bg-white/95 backdrop-blur-sm overflow-hidden" id="house-rules">
                    <div className="h-2 bg-gradient-to-r from-amber-600 via-rose-500 to-amber-600" />
                    <CardHeader className="bg-gradient-to-r from-amber-50 via-rose-50/40 to-amber-50 border-b border-amber-200/60">
                      <CardTitle className="text-2xl font-black text-amber-950 uppercase tracking-tight">{houseRules.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 space-y-6">
                      {filterSubsections(houseRules.subsections).map((sub) => (
                        <section key={sub.id} id={sub.id} className="scroll-mt-24 border-b border-stone-100 last:border-0 pb-6 last:pb-0">
                          <Collapsible open={!!openSubsections[sub.id]} onOpenChange={(isOpen) => setOpenSubsections(prev => ({ ...prev, [sub.id]: isOpen }))}>
                            <CollapsibleTrigger className="w-full flex items-center justify-between py-2 text-left group">
                              <h3 className="text-xl font-bold text-stone-850 group-hover:text-amber-800 transition-colors">{sub.title}</h3>
                              <ChevronDown className={`w-5 h-5 text-stone-400 group-hover:text-amber-700 transition-transform ${openSubsections[sub.id] ? "rotate-180" : ""}`} />
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-4 pt-2">
                              {sub.content.map((paragraph: string, idx: number) => renderParagraph(paragraph, idx))}
                            </CollapsibleContent>
                          </Collapsible>
                        </section>
                      ))}
                    </CardContent>
                  </Card>
                )}

              </div>
            </div>
          </TabsContent>

          {/* Effects Dictionary Tab */}
          <TabsContent value="effects" className="space-y-6">
            {/* Sticky Navigation & Quick Jump Controls */}
            <div className="sticky top-16 z-30 bg-[#FDF5F0]/95 backdrop-blur-md py-2.5 border-b border-amber-900/10">
              {/* Search Bar & Primary Jump Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
                <div ref={searchContainerRef} className="relative flex-1">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    ref={effectsInputRef}
                    type="text"
                    placeholder="Search by card / board name"
                    value={effectsSearchQuery}
                    onFocus={() => setIsAutocompleteOpen(true)}
                    onChange={(e) => {
                      setEffectsSearchQuery(e.target.value);
                      setIsAutocompleteOpen(true);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        setIsAutocompleteOpen(false);
                        e.currentTarget.blur();
                      } else if (e.key === "Escape") {
                        setIsAutocompleteOpen(false);
                        e.currentTarget.blur();
                      }
                    }}
                    className="w-full bg-white border border-stone-200 rounded-xl py-2 pl-9 pr-8 text-sm text-stone-850 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 shadow-sm transition-all"
                  />
                  {effectsSearchQuery && (
                    <button
                      onClick={() => {
                        setEffectsSearchQuery("");
                        setIsAutocompleteOpen(false);
                      }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-400 hover:text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-full w-4 h-4 flex items-center justify-center transition-colors"
                    >
                      ✕
                    </button>
                  )}

                  {/* Autocomplete Suggestions Dropdown */}
                  {isAutocompleteOpen && autocompleteSuggestions.length > 0 && (
                    <div className="absolute left-0 right-0 top-full mt-1.5 z-50 bg-white/95 backdrop-blur-md border border-stone-200 rounded-xl shadow-xl overflow-hidden divide-y divide-stone-100 max-h-64 overflow-y-auto animate-in fade-in slide-in-from-top-1 duration-150">
                      <div className="px-3 py-1.5 bg-stone-50/80 text-[11px] font-bold uppercase tracking-wider text-stone-500 flex justify-between items-center select-none">
                        <span>Suggested Cards & Boards</span>
                        <span className="text-[10px] font-normal text-stone-400 lowercase">click to select</span>
                      </div>
                      {autocompleteSuggestions.map((item, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onMouseDown={(e) => {
                            e.preventDefault();
                            handleSelectSuggestion(item);
                          }}
                          className="w-full text-left px-3.5 py-2.5 flex items-center justify-between gap-2 hover:bg-amber-50/80 active:bg-amber-100/80 transition-colors cursor-pointer group"
                        >
                          <span className="text-sm font-semibold text-stone-850 group-hover:text-amber-950 transition-colors truncate">
                            {renderHighlightedName(item.name, effectsSearchQuery)}
                          </span>
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border shrink-0 ${getCategoryBadgeStyle(item.category)}`}>
                            {item.category}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Jump-To Buttons */}
                <div className="grid grid-cols-4 gap-1 sm:flex sm:items-center sm:gap-1.5 w-full sm:w-auto shrink-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleJumpToEffectSection("age-cards")}
                    className="text-[11px] sm:text-xs h-8 sm:h-9 px-1 sm:px-3 font-semibold text-stone-700 bg-white hover:bg-stone-50 border-stone-200 shadow-sm whitespace-nowrap"
                  >
                    Age cards
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleJumpToEffectSection("leader-cards")}
                    className="text-[11px] sm:text-xs h-8 sm:h-9 px-1 sm:px-3 font-semibold text-stone-700 bg-white hover:bg-stone-50 border-stone-200 shadow-sm whitespace-nowrap"
                  >
                    Leaders
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleJumpToEffectSection("board-stages")}
                    className="text-[11px] sm:text-xs h-8 sm:h-9 px-1 sm:px-3 font-semibold text-stone-700 bg-white hover:bg-stone-50 border-stone-200 shadow-sm whitespace-nowrap"
                  >
                    Board
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleJumpToEffectSection("projects")}
                    className="text-[11px] sm:text-xs h-8 sm:h-9 px-1 sm:px-3 font-semibold text-stone-700 bg-white hover:bg-stone-50 border-stone-200 shadow-sm whitespace-nowrap"
                  >
                    Projects
                  </Button>
                </div>
              </div>

              {/* Card Color Filter Buttons */}
              <div className="mt-2 flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-semibold text-stone-500 mr-0.5 select-none">
                  Color:
                </span>
                {EFFECT_CARD_COLORS.map((color) => {
                  const isSelected = selectedEffectColor === color.id;
                  return (
                    <button
                      key={color.id}
                      type="button"
                      title={color.label}
                      aria-label={`Filter by ${color.label} cards`}
                      aria-pressed={isSelected}
                      onClick={() => {
                        const next = isSelected ? null : color.id;
                        setSelectedEffectColor(next);
                        if (next) {
                          setTimeout(() => {
                            scrollToSection(next === "leader" ? "leader-cards" : "age-cards");
                          }, 30);
                        }
                      }}
                      className={`w-6 h-7 sm:w-7 sm:h-7 rounded-md border-2 transition-all cursor-pointer flex items-center justify-center shadow-xs ${color.swatchClass} ${
                        isSelected
                          ? `ring-2 ring-offset-1 ${color.activeRingClass} scale-110 shadow-md`
                          : selectedEffectColor
                          ? "opacity-45 hover:opacity-100 hover:scale-105"
                          : "hover:scale-105"
                      }`}
                    >
                      {isSelected && (
                        <span className={`text-[11px] font-black leading-none ${color.checkClass}`}>
                          ✓
                        </span>
                      )}
                    </button>
                  );
                })}
                {selectedEffectColor && (
                  <button
                    type="button"
                    onClick={() => setSelectedEffectColor(null)}
                    className="ml-1 text-[11px] font-semibold text-stone-600 bg-white border border-stone-200 hover:bg-stone-100 rounded-full px-2 py-0.5 flex items-center gap-1 shadow-xs transition-colors cursor-pointer"
                  >
                    <span>
                      {EFFECT_CARD_COLORS.find((c) => c.id === selectedEffectColor)?.label}
                    </span>
                    <span className="text-stone-400">✕</span>
                  </button>
                )}
              </div>
            </div>

            {/* No Results Empty State */}
            {filteredAgeCards.length === 0 && filteredLeaderCards.length === 0 && filteredWonderStages.length === 0 && filteredEdifices.length === 0 && (
              <Card className="border-stone-200 shadow-md bg-white p-8 text-center max-w-md mx-auto my-6">
                <HelpCircle className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-stone-850 mb-1">No matching effects found</h3>
                <p className="text-xs text-stone-500 mb-3">
                  {effectsSearchQuery && selectedEffectColor
                    ? `No ${EFFECT_CARD_COLORS.find((c) => c.id === selectedEffectColor)?.label} card effects found matching "${effectsSearchQuery}".`
                    : selectedEffectColor
                    ? `No effects found for ${EFFECT_CARD_COLORS.find((c) => c.id === selectedEffectColor)?.label} cards.`
                    : `No effects found matching "${effectsSearchQuery}".`}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setEffectsSearchQuery("");
                    setSelectedEffectColor(null);
                  }}
                >
                  Clear Filters
                </Button>
              </Card>
            )}

            {/* 1. AGE CARDS SECTION (INCLUDES CITIES) */}
            {filteredAgeCards.length > 0 && (
              <section id="age-cards" className="scroll-mt-32 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-stone-300/60">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-stone-900">Age cards</h2>
                    <span className="text-xs text-stone-500 font-medium">
                      (Includes Cities)
                    </span>
                  </div>
                </div>

                <div className="flex flex-col space-y-1.5">
                  {filteredAgeCards.map((effect, idx) => (
                    <div key={idx} className="bg-white border border-stone-200 shadow-sm rounded-lg flex flex-row items-stretch overflow-hidden hover:border-stone-300 transition-colors">
                      <div className="bg-white p-0 border-r border-stone-100 flex items-center justify-center w-[30%] sm:w-auto sm:max-w-[45%] shrink-0 m-0">
                        <div className="flex flex-col w-full items-center justify-center gap-0 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-0 m-0 p-0">
                          {effect.images.map((imgSrc, imgIdx) => (
                            <div key={imgIdx} className="relative w-full aspect-square sm:w-20 sm:h-20 m-0 p-0">
                              <Image 
                                src={imgSrc} 
                                alt={`Effect Symbol ${imgIdx + 1}`} 
                                fill 
                                className="object-contain p-0 m-0"
                                unoptimized
                                onError={(e) => {
                                   (e.target as HTMLImageElement).src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="p-2.5 sm:p-4 flex items-center flex-1">
                        <p className="text-xs sm:text-base text-stone-800 leading-snug">
                          {effect.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 2. LEADER CARDS SECTION (NO SUBSECTIONS) */}
            {filteredLeaderCards.length > 0 && (
              <section id="leader-cards" className="scroll-mt-32 space-y-3 pt-6">
                <div className="flex items-center justify-between pb-2 border-b border-stone-300/60">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-stone-900">Leader cards</h2>
                  </div>
                </div>

                <div className="flex flex-col space-y-1.5">
                  {filteredLeaderCards.map((effect, idx) => (
                    <div key={idx} className="bg-white border border-stone-200 shadow-sm rounded-lg flex flex-row items-stretch overflow-hidden hover:border-stone-300 transition-colors">
                      <div className="bg-white p-0 border-r border-stone-100 flex items-center justify-center w-[30%] sm:w-auto sm:max-w-[45%] shrink-0 m-0">
                        <div className="relative w-full aspect-square sm:w-20 sm:h-20 m-0 p-0">
                          <Image
                            src={effect.images[0]}
                            alt="Leader Card Effect"
                            fill
                            className="object-contain p-1"
                            unoptimized
                            onError={(e) => {
                               (e.target as HTMLImageElement).src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
                            }}
                          />
                        </div>
                      </div>
                      <div className="p-2.5 sm:p-4 flex items-center flex-1">
                        <p className="text-xs sm:text-base text-stone-800 leading-snug">
                          {effect.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 3. BOARD STAGES SECTION */}
            {filteredWonderStages.length > 0 && (
              <section id="board-stages" className="scroll-mt-32 space-y-3 pt-6">
                <div className="flex items-center justify-between pb-2 border-b border-stone-300/60">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-stone-900">Board stages</h2>
                  </div>
                </div>

                <div className="flex flex-col space-y-1.5">
                  {filteredWonderStages.map((effect, idx) => (
                    <div key={idx} className="bg-white border border-stone-200 shadow-sm rounded-lg flex flex-row items-stretch overflow-hidden hover:border-stone-300 transition-colors">
                      <div className="bg-white p-0 border-r border-stone-100 flex items-center justify-center w-[30%] sm:w-auto sm:max-w-[45%] shrink-0 m-0">
                        <div className="relative w-full aspect-square sm:w-20 sm:h-20 m-0 p-0">
                          <Image
                            src={effect.images[0]}
                            alt="Board Stage Effect"
                            fill
                            className="object-contain p-1"
                            unoptimized
                            onError={(e) => {
                               (e.target as HTMLImageElement).src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
                            }}
                          />
                        </div>
                      </div>
                      <div className="p-2.5 sm:p-4 flex items-center flex-1">
                        <p className="text-xs sm:text-base text-stone-800 leading-snug">
                          {effect.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* 4. PROJECTS SECTION */}
            {filteredEdifices.length > 0 && (
              <section id="projects" className="scroll-mt-32 space-y-3 pt-6">
                <div className="flex items-center justify-between pb-2 border-b border-stone-300/60">
                  <div className="flex items-center gap-2">
                    <h2 className="text-xl font-bold text-stone-900">Projects</h2>
                  </div>
                </div>

                <div className="flex flex-col space-y-1.5">
                  {filteredEdifices.map((effect, idx) => (
                    <div key={idx} className="bg-white border border-stone-200 shadow-sm rounded-lg flex flex-row items-stretch overflow-hidden hover:border-stone-300 transition-colors">
                      <div className="bg-white p-0 border-r border-stone-100 flex items-center justify-center w-[30%] sm:w-auto sm:max-w-[45%] shrink-0 m-0">
                        <div className="relative w-full aspect-square sm:w-20 sm:h-20 m-0 p-0">
                          <Image
                            src={effect.images[0]}
                            alt="Project Effect"
                            fill
                            className="object-contain p-1"
                            unoptimized
                            onError={(e) => {
                               (e.target as HTMLImageElement).src = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=';
                            }}
                          />
                        </div>
                      </div>
                      <div className="p-2.5 sm:p-4 flex items-center flex-1">
                        <p className="text-xs sm:text-base text-stone-800 leading-snug">
                          {effect.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </TabsContent>

          {/* Card Distributions Tab */}
          <TabsContent value="distributions" className="space-y-6">
            {/* Top Control Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-stone-200 shadow-md">
              <div>
                <h2 className="text-xl font-bold text-stone-850">Cards List</h2>
                <p className="text-sm text-stone-500">
                  {playerCount === 8 ? (
                    <span>
                      Card distribution for <strong>8 players</strong> (Cities expansion). Setup uses 7-player base cards, dealing 7 cards each.
                    </span>
                  ) : (
                    "Card distribution by player count. Click any card to view its construction cost."
                  )}
                </p>
              </div>
              <div className="flex items-center gap-2 bg-stone-50 p-1 rounded-lg border border-stone-200 shadow-sm shrink-0">
                <div className="flex items-center gap-1.5 ml-2 text-xs font-semibold text-stone-600">
                  <Users className="w-4 h-4 text-stone-400" />
                  <span>Players:</span>
                </div>
                <div className="flex">
                    {[3, 4, 5, 6, 7, 8].map((num) => (
                      <Button
                        key={num}
                        variant={playerCount === num ? "default" : "ghost"}
                        size="sm"
                        className={`w-9 h-9 p-0 rounded-md transition-colors ${playerCount === num ? 'bg-[#5D4037] text-white hover:bg-[#4a332d]' : 'text-stone-600 hover:text-stone-900'}`}
                        onClick={() => setPlayerCount(num)}
                      >
                        {num}
                      </Button>
                    ))}
                  </div>
                </div>
              </div>

            {/* Search and Jump-To Bar */}
            <div className="bg-white/80 backdrop-blur-sm p-3.5 sm:p-4 rounded-xl border border-stone-200 shadow-sm flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
              {/* Search input */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  placeholder="Search cards by name... (e.g. Baths, Workers Guild, Militia, Alexander)"
                  value={cardsSearchQuery}
                  onChange={(e) => setCardsSearchQuery(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2 pl-9 pr-8 text-sm text-stone-850 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 transition-all font-medium"
                />
                {cardsSearchQuery && (
                  <button
                    onClick={() => setCardsSearchQuery("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-400 hover:text-stone-600 bg-stone-200/70 hover:bg-stone-300 rounded-full w-4 h-4 flex items-center justify-center transition-colors"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Jump-To Buttons */}
              <div className="flex items-center gap-1.5 w-full md:w-auto shrink-0">
                <span className="text-xs font-bold text-stone-400 uppercase tracking-wider mr-1 hidden md:inline shrink-0">Jump to:</span>
                <div className="grid grid-cols-4 gap-1.5 w-full md:flex md:w-auto">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => jumpToCardsSection("cards-base-ages")}
                    className="text-[11.5px] sm:text-xs h-8 px-1 sm:px-2.5 font-semibold text-black bg-white hover:bg-stone-50 border-stone-300 shadow-sm"
                  >
                    Base cards
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => jumpToCardsSection("cards-guilds")}
                    className="text-[11.5px] sm:text-xs h-8 px-1 sm:px-2.5 font-semibold text-black bg-white hover:bg-stone-50 border-stone-300 shadow-sm"
                  >
                    Guilds
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => jumpToCardsSection("cards-cities")}
                    className="text-[11.5px] sm:text-xs h-8 px-1 sm:px-2.5 font-semibold text-black bg-white hover:bg-stone-50 border-stone-300 shadow-sm"
                  >
                    City
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => jumpToCardsSection("cards-leaders")}
                    className="text-[11.5px] sm:text-xs h-8 px-1 sm:px-2.5 font-semibold text-black bg-white hover:bg-stone-50 border-stone-300 shadow-sm"
                  >
                    Leaders
                  </Button>
                </div>
              </div>
            </div>

            {/* Search Match Summary when searching */}
            {cardsSearchQuery.trim() && (
              <div className="flex items-center justify-between px-3.5 py-2 bg-amber-50/80 border border-amber-200 rounded-lg text-xs text-amber-900 font-medium">
                <span>
                  Found <strong>{totalCardsMatches}</strong> card{totalCardsMatches === 1 ? '' : 's'} matching &ldquo;{cardsSearchQuery}&rdquo;
                </span>
                <button
                  onClick={() => setCardsSearchQuery("")}
                  className="text-amber-800 underline hover:text-amber-950 font-bold ml-2 cursor-pointer"
                >
                  Clear filter
                </button>
              </div>
            )}

            {/* Three Separate Boxes for Ages */}
            <div id="cards-base-ages" className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start scroll-mt-24">
              {[1, 2, 3].map(age => (
                <Card key={age} className="border-stone-200 shadow-md bg-white/90 backdrop-blur-sm overflow-hidden flex flex-col">
                  <Collapsible open={openAges[age]} onOpenChange={() => setOpenAges(prev => ({ ...prev, [age]: !prev[age] }))}>
                    <CollapsibleTrigger className="w-full">
                      {/* Header: Metallic Gradient Age Banner */}
                      <div className={`py-3 px-4 font-black flex items-center justify-between border-b shadow-sm transition-all duration-200 cursor-pointer select-none ${
                        age === 1 
                          ? 'bg-gradient-to-r from-[#8C5A3C] via-[#A87C5C] to-[#8C5A3C] text-stone-100 border-[#6D4228] hover:brightness-105' 
                          : age === 2 
                          ? 'bg-gradient-to-r from-[#A0A0A0] via-[#D8D8D8] to-[#A0A0A0] text-stone-900 border-stone-400 hover:brightness-105' 
                          : 'bg-gradient-to-r from-[#B59410] via-[#E6C635] to-[#B59410] text-[#3D2F00] border-[#927608] hover:brightness-105'
                      }`}>
                        <span className="flex-1 text-center font-black">AGE {age === 1 ? 'I' : age === 2 ? 'II' : 'III'}</span>
                        <ChevronDown className={`w-4 h-4 transition-transform shrink-0 duration-200 ${openAges[age] ? 'rotate-180' : ''}`} />
                      </div>
                    </CollapsibleTrigger>
                    <CollapsibleContent className="transition-all duration-300 ease-in-out">
                      {/* Body: Card list */}
                      <CardContent className="p-4">
                        <ul className="space-y-2">
                          {searchedBaseCardsByAge[age as 1|2|3].length === 0 ? (
                            <li className="text-xs text-stone-400 italic text-center py-4">No cards in Age {age === 1 ? 'I' : age === 2 ? 'II' : 'III'} matching &ldquo;{cardsSearchQuery}&rdquo;</li>
                          ) : searchedBaseCardsByAge[age as 1|2|3].map((card, idx) => {
                            const cardKey = `${card.name}-${age}`;
                            const cost = cardCostsData[card.name];
                            const isOpen = !!openCardCosts[cardKey];
                            const isClickable = Boolean(cost);

                            return (
                              <li key={idx} className="flex flex-col">
                                <div
                                  onClick={() => isClickable && toggleCardCost(cardKey)}
                                  className={`flex items-center px-4 py-2 border shadow-sm transition-all select-none ${
                                    isClickable ? "cursor-pointer hover:brightness-95" : ""
                                  } ${getTypeColor(card.type)} ${
                                    isOpen ? "rounded-t-lg rounded-b-none border-b-0" : "rounded-lg"
                                  }`}
                                >
                                  <span className="font-semibold text-[15px] w-[140px] sm:w-[160px] shrink-0 leading-tight pr-1">{renderHighlightedName(card.name, cardsSearchQuery)}</span>
                                  <div className="flex flex-1 justify-center items-center">
                                    {renderCardImages(card.name, "h-7 sm:h-8 w-auto object-contain shrink-0")}
                                  </div>
                                  <div className="shrink-0 ml-2">
                                    <span className="flex items-center justify-center bg-white/50 border border-black/10 font-black rounded-full w-7 h-7 text-sm shadow-inner">
                                      x{card.copies}
                                    </span>
                                  </div>
                                </div>

                                {/* Connected Cost Bar */}
                                {isOpen && cost && (
                                  <div className="flex items-center justify-start gap-2.5 px-3.5 py-1.5 bg-stone-100/95 border-x border-b border-stone-300 rounded-b-lg shadow-inner -mt-[1px] animate-in fade-in slide-in-from-top-1 duration-150">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 shrink-0">Cost:</span>
                                    <div className="flex items-center gap-1.5 flex-wrap">
                                      {cost.free ? (
                                        <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-sm">
                                          FREE
                                        </span>
                                      ) : cost.images && cost.images.length > 0 ? (
                                        <div className="flex items-center gap-1.5 flex-wrap">
                                          {cost.images.map((imgSrc, imgIdx) => (
                                            <div key={imgIdx} className="relative w-6 h-6 shrink-0 drop-shadow-sm">
                                              <Image
                                                src={imgSrc}
                                                alt="Cost icon"
                                                fill
                                                className="object-contain"
                                                unoptimized
                                              />
                                            </div>
                                          ))}
                                        </div>
                                      ) : (
                                        <span className="text-[11px] text-stone-400 italic">Free</span>
                                      )}
                                    </div>
                                  </div>
                                )}
                              </li>
                            );
                          })}
                        </ul>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              ))}
            </div>

            {/* Guild Cards Section (Age III) */}
            <div id="cards-guilds" className="mt-8 space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-stone-800 tracking-tight flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-purple-600 inline-block shadow-sm"></span>
                  Guild Cards
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 bg-purple-50 text-purple-700 border border-purple-200 rounded-full">
                  {playerCount === 8 ? 9 : playerCount + 2}/{guildCards.length} cards
                </span>
              </div>

              <Card className="border-stone-200 shadow-md bg-white/90 backdrop-blur-sm overflow-hidden flex flex-col">
                <Collapsible open={openGuilds} onOpenChange={setOpenGuilds}>
                  <CollapsibleTrigger className="w-full">
                    <div className="py-3 px-4 font-black flex items-center justify-between border-b shadow-sm transition-all duration-200 cursor-pointer select-none bg-gradient-to-r from-[#6B21A8] via-[#8B5CF6] to-[#6B21A8] text-white border-[#581C87] hover:brightness-105">
                      <span className="flex-1 text-center font-black tracking-wide">AGE III GUILDS</span>
                      <ChevronDown className={`w-4 h-4 transition-transform shrink-0 duration-200 ${openGuilds ? 'rotate-180' : ''}`} />
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="transition-all duration-300 ease-in-out">
                    <CardContent className="p-4">
                      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {searchedGuildCards.length === 0 ? (
                        <li className="col-span-full text-xs text-stone-400 italic text-center py-4">No Guild cards matching &ldquo;{cardsSearchQuery}&rdquo;</li>
                      ) : searchedGuildCards.map((card, idx) => {
                          const cardKey = `guild-${card.name}`;
                          const cost = cardCostsData[card.name];
                          const isOpen = !!openCardCosts[cardKey];
                          const isClickable = Boolean(cost);

                          return (
                            <li key={idx} className="flex flex-col">
                              <div
                                onClick={() => isClickable && toggleCardCost(cardKey)}
                                className={`flex items-center px-4 py-2 border shadow-sm transition-all select-none ${
                                  isClickable ? "cursor-pointer hover:brightness-95" : ""
                                } ${getTypeColor(card.type)} ${
                                  isOpen ? "rounded-t-lg rounded-b-none border-b-0" : "rounded-lg"
                                }`}
                              >
                                <div className={`flex flex-col w-[140px] sm:w-[160px] ${card.name === "Philosophers Guild" ? "whitespace-nowrap" : ""} shrink-0 leading-tight pr-1`}>
                                  <span className="font-semibold text-[14px] sm:text-[15px]">
                                    {renderHighlightedName(card.name, cardsSearchQuery)}
                                  </span>
                                  {EXPANSION_GUILD_ALIASES[card.name] && (
                                    <span className="text-[10px] text-stone-600 font-normal">
                                      {EXPANSION_GUILD_ALIASES[card.name].primary}
                                    </span>
                                  )}
                                </div>
                                <div className="flex flex-1 justify-center items-center">
                                  {renderCardImages(card.name, "h-7 sm:h-8 w-auto object-contain shrink-0")}
                                </div>
                              </div>

                              {/* Connected Cost Bar */}
                              {isOpen && cost && (
                                <div className="flex items-center justify-start gap-2.5 px-3.5 py-1.5 bg-stone-100/95 border-x border-b border-stone-300 rounded-b-lg shadow-inner -mt-[1px] animate-in fade-in slide-in-from-top-1 duration-150">
                                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 shrink-0">Cost:</span>
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    {cost.free ? (
                                      <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-sm">
                                        FREE
                                      </span>
                                    ) : cost.images && cost.images.length > 0 ? (
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        {cost.images.map((imgSrc, imgIdx) => (
                                          <div key={imgIdx} className="relative w-6 h-6 shrink-0 drop-shadow-sm">
                                            <Image
                                              src={imgSrc}
                                              alt="Cost icon"
                                              fill
                                              className="object-contain"
                                              unoptimized
                                            />
                                          </div>
                                        ))}
                                      </div>
                                    ) : (
                                      <span className="text-[11px] text-stone-400 italic">Free</span>
                                    )}
                                  </div>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            </div>

            {/* City Cards Section (Ages I, II, III) */}
            <div id="cards-cities" className="mt-8 space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-stone-800 tracking-tight flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-slate-900 inline-block shadow-sm"></span>
                  City Cards
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 bg-slate-100 text-slate-800 border border-slate-300 rounded-full">
                  {playerCount === 8 ? 21 : playerCount * 3}/42 cards ({playerCount === 8 ? 7 : playerCount} per age)
                </span>
              </div>

              {/* Three Separate Boxes for City Ages */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
                {([1, 2, 3] as const).map(age => (
                  <Card key={age} className="border-stone-200 shadow-md bg-white/90 backdrop-blur-sm overflow-hidden flex flex-col">
                    <Collapsible open={openCityAges[age]} onOpenChange={() => setOpenCityAges(prev => ({ ...prev, [age]: !prev[age] }))}>
                      <CollapsibleTrigger className="w-full">
                        <div className={`py-3 px-4 font-black flex items-center justify-between border-b shadow-sm transition-all duration-200 cursor-pointer select-none ${
                          age === 1 
                            ? 'bg-gradient-to-r from-slate-950 via-slate-800 to-slate-950 text-amber-200 border-slate-700 hover:brightness-110' 
                            : age === 2 
                            ? 'bg-gradient-to-r from-slate-950 via-slate-800 to-slate-950 text-slate-200 border-slate-700 hover:brightness-110' 
                            : 'bg-gradient-to-r from-slate-950 via-slate-800 to-slate-950 text-amber-400 border-slate-700 hover:brightness-110'
                        }`}>
                          <span className="flex-1 text-center font-black tracking-wide">CITIES — AGE {age === 1 ? 'I' : age === 2 ? 'II' : 'III'}</span>
                          <ChevronDown className={`w-4 h-4 transition-transform shrink-0 duration-200 ${openCityAges[age] ? 'rotate-180' : ''}`} />
                        </div>
                      </CollapsibleTrigger>
                      <CollapsibleContent className="transition-all duration-300 ease-in-out">
                        <CardContent className="p-4">
                          <ul className="space-y-2">
                            {searchedCityCardsByAge[age].length === 0 ? (
                                <li className="text-xs text-stone-400 italic text-center py-4">No City cards in Age {age === 1 ? 'I' : age === 2 ? 'II' : 'III'} matching &ldquo;{cardsSearchQuery}&rdquo;</li>
                              ) : searchedCityCardsByAge[age].map((card, idx) => {
                              const cardKey = `city-${card.name}-${age}`;
                              const cost = cardCostsData[card.name];
                              const isOpen = !!openCardCosts[cardKey];
                              const isClickable = Boolean(cost);

                              return (
                                <li key={idx} className="flex flex-col">
                                  <div
                                    onClick={() => isClickable && toggleCardCost(cardKey)}
                                    className={`flex items-center px-4 py-2 border shadow-sm transition-all select-none ${
                                      isClickable ? "cursor-pointer hover:brightness-110" : ""
                                    } ${getTypeColor(card.type)} ${
                                      isOpen ? "rounded-t-lg rounded-b-none border-b-0" : "rounded-lg"
                                    }`}
                                  >
                                    <span className={`font-semibold text-[15px] w-[140px] sm:w-[160px] ${(card.name.includes("Clandestine Wharf") || card.name === "Chamber of Builders") ? "whitespace-nowrap" : ""} shrink-0 leading-tight pr-1`}>{renderHighlightedName(card.name, cardsSearchQuery)}</span>
                                    <div className="flex flex-1 justify-center items-center">
                                      {renderCardImages(card.name, "h-7 sm:h-8 w-auto object-contain shrink-0")}
                                    </div>
                                  </div>

                                  {/* Connected Cost Bar */}
                                  {isOpen && cost && (
                                    <div className="flex items-center justify-start gap-2.5 px-3.5 py-1.5 bg-stone-100/95 border-x border-b border-stone-300 rounded-b-lg shadow-inner -mt-[1px] animate-in fade-in slide-in-from-top-1 duration-150">
                                      <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 shrink-0">Cost:</span>
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        {cost.free ? (
                                          <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-sm">
                                            FREE
                                          </span>
                                        ) : cost.images && cost.images.length > 0 ? (
                                          <div className="flex items-center gap-1.5 flex-wrap">
                                            {cost.images.map((imgSrc, imgIdx) => (
                                              <div key={imgIdx} className="relative w-6 h-6 shrink-0 drop-shadow-sm">
                                                <Image
                                                  src={imgSrc}
                                                  alt="Cost icon"
                                                  fill
                                                  className="object-contain"
                                                  unoptimized
                                                />
                                              </div>
                                            ))}
                                          </div>
                                        ) : (
                                          <span className="text-[11px] text-stone-400 italic">Free</span>
                                        )}
                                      </div>
                                    </div>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </CardContent>
                      </CollapsibleContent>
                    </Collapsible>
                  </Card>
                ))}
              </div>
            </div>

            {/* Leader Cards Section */}
            <div id="cards-leaders" className="mt-8 space-y-4 scroll-mt-24">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-stone-800 tracking-tight flex items-center gap-2">
                  <span className="w-3.5 h-3.5 rounded-full bg-[#E5E0D0] border border-stone-300 inline-block shadow-sm"></span>
                  Leader Cards
                </h3>
                <span className="text-xs font-semibold px-2.5 py-1 bg-[#F7F5EE] text-[#2D2A26] border border-[#E0DBCF] rounded-full">
                  {playerCount * 4}/55 cards
                </span>
              </div>

              <Card className="border-stone-200 shadow-md bg-white/90 backdrop-blur-sm overflow-hidden flex flex-col">
                <Collapsible open={openLeaders} onOpenChange={setOpenLeaders}>
                  <CollapsibleTrigger className="w-full">
                    <div className="py-3 px-4 font-black flex items-center justify-between border-b shadow-sm transition-all duration-200 cursor-pointer select-none bg-gradient-to-r from-[#EDEAE1] via-[#F7F5EE] to-[#EDEAE1] text-[#2D2A26] border-[#DDD8C9] hover:brightness-95">
                      <span className="flex-1 text-center font-black tracking-wide">LEADERS</span>
                      <ChevronDown className={`w-4 h-4 transition-transform shrink-0 duration-200 ${openLeaders ? 'rotate-180' : ''}`} />
                    </div>
                  </CollapsibleTrigger>
                  <CollapsibleContent className="transition-all duration-300 ease-in-out">
                    <CardContent className="p-4">
                      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5">
                        {cardListLeaders.length === 0 ? (
                        <li className="col-span-full text-xs text-stone-400 italic text-center py-4">No Leader cards matching &ldquo;{cardsSearchQuery}&rdquo;</li>
                      ) : cardListLeaders.map((card, idx) => {
                          const cardKey = `leader-${card.name}`;
                          const cost = cardCostsData[card.name];
                          const isOpen = !!openCardCosts[cardKey];
                          const isClickable = Boolean(cost);

                          return (
                            <li key={idx} className="flex flex-col">
                              <div
                                onClick={() => isClickable && toggleCardCost(cardKey)}
                                className={`flex items-center px-4 py-2 border shadow-sm transition-all select-none ${
                                  isClickable ? "cursor-pointer hover:brightness-95" : ""
                                } ${getTypeColor(card.type)} ${
                                  isOpen ? "rounded-t-lg rounded-b-none border-b-0" : "rounded-lg"
                                }`}
                              >
                                <span className="font-semibold text-[15px] w-[140px] sm:w-[160px] shrink-0 leading-tight pr-1">{renderHighlightedName(card.name, cardsSearchQuery)}</span>
                                <div className="flex flex-1 justify-center items-center">
                                  {renderCardImages(card.name, "h-7 sm:h-8 w-auto object-contain shrink-0")}
                                </div>
                              </div>

                              {/* Connected Cost Bar */}
                              {isOpen && cost && (
                                <div className="flex items-center justify-start gap-2.5 px-3.5 py-1.5 bg-stone-100/95 border-x border-b border-stone-300 rounded-b-lg shadow-inner -mt-[1px] animate-in fade-in slide-in-from-top-1 duration-150">
                                  <span className="text-[11px] font-bold uppercase tracking-wider text-stone-500 shrink-0">Cost:</span>
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    {cost.free ? (
                                      <span className="px-2 py-0.5 rounded-md text-[11px] font-black bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-sm">
                                        FREE
                                      </span>
                                    ) : cost.images && cost.images.length > 0 ? (
                                      <div className="flex items-center gap-1.5 flex-wrap">
                                        {cost.images.map((imgSrc, imgIdx) => (
                                          <div key={imgIdx} className="relative w-6 h-6 shrink-0 drop-shadow-sm">
                                            <Image
                                              src={imgSrc}
                                              alt="Cost icon"
                                              fill
                                              className="object-contain"
                                              unoptimized
                                            />
                                          </div>
                                        ))}
                                      </div>
                                    ) : (
                                      <span className="text-[11px] text-stone-400 italic">Free</span>
                                    )}
                                  </div>
                                </div>
                              )}
                            </li>
                          );
                        })}
                      </ul>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            </div>
          </TabsContent>

          {/* Symbol Chains Tab */}
          <TabsContent value="chains">
            <Card className="border-stone-200 shadow-lg bg-white/80 backdrop-blur-sm">
              <CardHeader className="border-b bg-stone-50/50">
                <CardTitle className="text-xl text-stone-800">Symbol Chains (Upgrade Paths)</CardTitle>
                <p className="text-sm text-stone-500">If you have the base building, you can construct the subsequent upgraded buildings for free in later ages.</p>
              </CardHeader>
              <CardContent className="p-6">
                <div className="flex flex-col space-y-4">
                  {chainsData.map((chain, idx) => (
                    <div key={idx} style={getRowBackgroundStyle(chain)} className="flex flex-row items-stretch justify-between border border-stone-200 rounded-xl shadow-sm hover:border-amber-400 transition-colors w-full overflow-hidden">
                      {/* Column 1: Age I Card (24% width) */}
                      <div className={`w-[24%] text-center flex flex-col justify-center items-center gap-1 p-2 sm:p-4 ${chain.age1 ? getTextColor(getCardColor(chain.age1)) : 'text-stone-600'}`}>
                        {chain.age1 ? (
                          <>
                            <span className="font-bold text-[10px] sm:text-[14px] leading-tight break-words block">
                              {chain.age1}
                            </span>
                            {renderCardImages(chain.age1)}
                          </>
                        ) : (
                          <div className="w-full h-4" />
                        )}
                      </div>

                      {/* Column 2: Symbol 12 (14% width) */}
                      <div className="w-[14%] flex justify-center items-center shrink-0 p-2 sm:p-4">
                        {chain.symbol12 ? (
                          <div className="relative w-7 h-7 sm:w-9 sm:h-9 shrink-0">
                            <Image 
                              src={chain.symbol12} 
                              alt="Chain symbol" 
                              fill 
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                        ) : (
                          <div className="w-7 h-7 sm:w-9 sm:h-9" />
                        )}
                      </div>

                      {/* Column 3: Age II Card OR 1st-to-3rd direct Symbol (24% width) */}
                      <div className={`w-[24%] text-center flex flex-col justify-center items-center gap-1 p-2 sm:p-4 ${chain.age2 ? getTextColor(getCardColor(chain.age2)) : 'text-stone-600'}`}>
                        {chain.age2 ? (
                          <>
                            <span className="font-bold text-[10px] sm:text-[14px] leading-tight break-words block">
                              {chain.age2}
                            </span>
                            {renderCardImages(chain.age2)}
                          </>
                        ) : chain.symbol13 ? (
                          <div className="relative w-7 h-7 sm:w-9 sm:h-9 shrink-0">
                            <Image 
                              src={chain.symbol13} 
                              alt="Chain symbol" 
                              fill 
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                        ) : (
                          <div className="w-full h-4" />
                        )}
                      </div>

                      {/* Column 4: Symbol 23 (14% width) */}
                      <div className="w-[14%] flex justify-center items-center shrink-0 p-2 sm:p-4">
                        {chain.symbol23 ? (
                          <div className="relative w-7 h-7 sm:w-9 sm:h-9 shrink-0">
                            <Image 
                              src={chain.symbol23} 
                              alt="Chain symbol" 
                              fill 
                              className="object-contain"
                              unoptimized
                            />
                          </div>
                        ) : (
                          <div className="w-7 h-7 sm:w-9 sm:h-9" />
                        )}
                      </div>

                      {/* Column 5: Age III Card (24% width) */}
                      <div className={`w-[24%] text-center flex flex-col justify-center items-center gap-1 p-2 sm:p-4 ${chain.age3 ? getTextColor(getCardColor(chain.age3)) : 'text-stone-600'}`}>
                        {chain.age3 ? (
                          <>
                            <span className="font-bold text-[10px] sm:text-[14px] leading-tight break-words block">
                              {chain.age3}
                            </span>
                            {renderCardImages(chain.age3)}
                          </>
                        ) : (
                          <div className="w-full h-4" />
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      {showScrollTop && (
        <Button
          className="fixed bottom-6 right-6 rounded-full shadow-xl p-3 bg-stone-800 text-white hover:bg-stone-700 z-50 transition-all duration-300 w-12 h-12 flex items-center justify-center"
          onClick={scrollToTop}
          size="icon"
          aria-label="Back to top"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}
    </div>
  );
}
