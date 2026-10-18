"use client";
import { useState, useMemo, useEffect } from "react";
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
import { effectsData, leadersEffectsData, LeaderEffectData } from "@/data/effects";
import { baseCards } from "@/data/cards";
import { chainsData } from "@/data/chains";
import { cardImagesData } from "@/data/cardImages";

const getImageExt = (name: string) => {
  const normalized = name.toUpperCase();
  const webps = ["3VP", "4VP", "5VP", "6VP", "7VP", "8VP", "CLAY", "CLOTH", "COMPASS", "GEAR", "GLASS", "ORE", "SCROLL", "SHIELD", "STONE", "TABLET", "WOOD"];
  return webps.includes(normalized) ? "webp" : "png";
};

const getNormalizedImageName = (name: string) => {
  if (name.toLowerCase().endsWith("vp")) {
    return name.slice(0, -2) + "VP";
  }
  if (name.length > 0) {
    return name.charAt(0).toUpperCase() + name.slice(1).toLowerCase();
  }
  return name;
};

const renderCardImages = (cardName: string, imgClass = "h-4 sm:h-5 w-auto object-contain shrink-0") => {
  const imageStr = cardImagesData[cardName];
  if (!imageStr) return null;
  
  const isSlash = imageStr.includes("/");
  const isComma = imageStr.includes(",");
  
  if (isSlash) {
    const parts = imageStr.split("/").map(s => getNormalizedImageName(s.trim()));
    return (
      <div className="flex items-center gap-1">
        {parts.map((p, i) => (
          <div key={i} className="flex items-center gap-1">
            <img src={`/cards-help-images/${p}.${getImageExt(p)}`} alt={p} className={imgClass} />
            {i < parts.length - 1 && <span className="text-[10px] sm:text-xs font-bold text-stone-500/70">/</span>}
          </div>
        ))}
      </div>
    );
  } else if (isComma) {
    const parts = imageStr.split(",").map(s => getNormalizedImageName(s.trim()));
    return (
      <div className="flex items-center gap-1">
        {parts.map((p, i) => (
          <img key={i} src={`/cards-help-images/${p}.${getImageExt(p)}`} alt={p} className={imgClass} />
        ))}
      </div>
    );
  } else {
    const p = getNormalizedImageName(imageStr.trim());
    return (
      <img src={`/cards-help-images/${p}.${getImageExt(p)}`} alt={p} className={imgClass} />
    );
  }
};

export default function HelpPage() {
  const [activeTab, setActiveTab] = useState("effects");
  const [playerCount, setPlayerCount] = useState(3);
  const [expandedSection, setExpandedSection] = useState<string | null>("base-overview");
  const [searchQuery, setSearchQuery] = useState("");
  const [effectsSearchQuery, setEffectsSearchQuery] = useState("");
  const [effectsCategoryFilter, setEffectsCategoryFilter] = useState<"all" | "general" | "leaders">("all");
  const [openSubsections, setOpenSubsections] = useState<Record<string, boolean>>({
    "base-overview": true,
    "leaders-overview": true,
    "cities-elements": true,
    "edifices-elements": true,
    "team-overview": true,
  });
  const [openAges, setOpenAges] = useState<Record<number, boolean>>({ 1: true, 2: true, 3: true });
  const [mounted, setMounted] = useState(false);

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

  const baseRules = rulesData.find(r => r.id === "base")!;
  const leadersRules = rulesData.find(r => r.id === "leaders")!;
  const citiesRules = rulesData.find(r => r.id === "cities")!;
  const edificesRules = rulesData.find(r => r.id === "edifices")!;
  const teamRules = rulesData.find(r => r.id === "team")!;

  useEffect(() => {
    const query = searchQuery.trim().toLowerCase();
    if (query) {
      const autoOpen: Record<string, boolean> = {};
      [baseRules, leadersRules, citiesRules, edificesRules, teamRules].forEach(section => {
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
  }, [searchQuery]);

  const filteredGeneralEffects = useMemo(() => {
    const q = effectsSearchQuery.trim().toLowerCase();
    if (!q) return effectsData;
    return effectsData.filter(e => e.description.toLowerCase().includes(q));
  }, [effectsSearchQuery]);

  const filteredLeadersEffects = useMemo(() => {
    const q = effectsSearchQuery.trim().toLowerCase();
    if (!q) return leadersEffectsData;
    return leadersEffectsData.filter(e => 
      e.description.toLowerCase().includes(q) || 
      e.section.toLowerCase().includes(q)
    );
  }, [effectsSearchQuery]);

  const leadersBySection = useMemo(() => {
    return {
      "Standard Leaders": filteredLeadersEffects.filter(e => e.section === "Standard Leaders"),
      "Expert Leaders": filteredLeadersEffects.filter(e => e.section === "Expert Leaders"),
      "Bonus Cities Leaders": filteredLeadersEffects.filter(e => e.section === "Bonus Cities Leaders"),
      "Wonder Effects": filteredLeadersEffects.filter(e => e.section === "Wonder Effects"),
    };
  }, [filteredLeadersEffects]);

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
      case "black": return "bg-gray-900 border-gray-950 text-white shadow-sm";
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

    // Check for callouts: Note, Important, Reminder, Clarification, Example, Definitions, Restrictions, Neighbors, City
    const noteMatch = trimmed.match(/^(Note|Important|Reminder|Clarification|Example|Definitions|Neighbors|City|Restrictions):\s+(.*)/i);
    if (noteMatch) {
      const type = noteMatch[1].toUpperCase();
      const rest = noteMatch[2];

      let bgColor = "bg-stone-50/70 border-stone-200 text-stone-850 shadow-sm";
      let icon = <Info className="w-5 h-5 text-stone-500 shrink-0 mt-0.5" />;

      if (type === "IMPORTANT" || type === "RESTRICTIONS") {
        bgColor = "bg-red-50/70 border-red-200 text-red-950 shadow-red-50/20";
        icon = <Info className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />;
      } else if (type === "REMINDER") {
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
      }

      return (
        <div key={idx} className={`p-4 rounded-xl border flex gap-3 my-3 ${bgColor} backdrop-blur-sm shadow-sm transition-all duration-300 hover:shadow-md`}>
          {icon}
          <div className="flex-1 text-[14px] leading-relaxed">
            <strong className="font-extrabold capitalize mr-1">{noteMatch[1]}:</strong>
            {formatText(rest)}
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
              <span>Card Distribution</span>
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
                      {[baseRules, leadersRules, citiesRules, edificesRules, teamRules].map((section) => {
                        const hasMatches = filterSubsections(section.subsections).length > 0;
                        const isExpanded = searchQuery.trim() 
                          ? hasMatches 
                          : expandedSection?.startsWith(section.id) || expandedSection === section.id;

                        if (searchQuery.trim() && !hasMatches) return null;

                        return (
                          <Collapsible key={section.id} open={isExpanded} onOpenChange={(isOpen) => setExpandedSection(isOpen ? section.id : null)}>
                            <CollapsibleTrigger className="w-full text-left px-3 py-2 text-sm rounded-md hover:bg-stone-100 text-stone-850 font-bold flex items-center justify-between group transition-colors">
                              <span className="flex items-center gap-1.5">
                                {section.id === "leaders" && <span>👑</span>}
                                {section.title}
                              </span>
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
                {![baseRules, leadersRules, citiesRules, edificesRules, teamRules].some(s => filterSubsections(s.subsections).length > 0) && (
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
                      <CardTitle className="text-2xl font-black text-amber-950 uppercase tracking-tight flex items-center gap-2.5">
                        <span className="text-2xl">👑</span>
                        <span>{leadersRules.title}</span>
                      </CardTitle>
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
                  <Card className="border-stone-200 shadow-lg bg-white/90 backdrop-blur-sm overflow-hidden" id="edifices">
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

              </div>
            </div>
          </TabsContent>

          {/* Effects Dictionary Tab */}
          <TabsContent value="effects" className="space-y-6">
            {/* Sticky Navigation & Quick Jump Controls */}
            <div className="sticky top-16 z-30 bg-[#FDF5F0]/95 backdrop-blur-md pt-2 pb-3 border-b border-amber-900/10 space-y-3">
              {/* Search Bar & Primary Jump Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center justify-between">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search effect descriptions... (e.g. coins, military, free, purple, leaders)"
                    value={effectsSearchQuery}
                    onChange={(e) => setEffectsSearchQuery(e.target.value)}
                    className="w-full bg-white border border-stone-200 rounded-xl py-2 pl-9 pr-8 text-sm text-stone-850 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 shadow-sm transition-all"
                  />
                  {effectsSearchQuery && (
                    <button
                      onClick={() => setEffectsSearchQuery("")}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs font-bold text-stone-400 hover:text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-full w-4 h-4 flex items-center justify-center transition-colors"
                    >
                      ✕
                    </button>
                  )}
                </div>

                {/* Jump-To Buttons */}
                <div className="flex items-center gap-1.5 shrink-0 overflow-x-auto pb-0.5 sm:pb-0">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => scrollToSection("general-effects")}
                    className="text-xs h-9 font-semibold text-stone-700 bg-white hover:bg-stone-50 border-stone-200 shadow-sm shrink-0"
                  >
                    📜 General Effects
                  </Button>
                  <Button
                    variant="default"
                    size="sm"
                    onClick={() => scrollToSection("leaders-effects")}
                    className="text-xs h-9 font-bold bg-amber-600 hover:bg-amber-700 text-white shadow-sm shrink-0 flex items-center gap-1.5"
                  >
                    <span>👑 Jump to Leaders Effects ↓</span>
                  </Button>
                </div>
              </div>

              {/* Filter Tabs & Section Sub-pills */}
              <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-stone-200/60">
                {/* Scope selector */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-stone-200 shadow-sm text-xs">
                  <button
                    onClick={() => setEffectsCategoryFilter("all")}
                    className={`px-3 py-1 rounded-md font-semibold transition-colors ${
                      effectsCategoryFilter === "all"
                        ? "bg-[#5D4037] text-white shadow-sm"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    All ({filteredGeneralEffects.length + filteredLeadersEffects.length})
                  </button>
                  <button
                    onClick={() => setEffectsCategoryFilter("general")}
                    className={`px-3 py-1 rounded-md font-semibold transition-colors ${
                      effectsCategoryFilter === "general"
                        ? "bg-[#5D4037] text-white shadow-sm"
                        : "text-stone-600 hover:text-stone-900"
                    }`}
                  >
                    General Cards ({filteredGeneralEffects.length})
                  </button>
                  <button
                    onClick={() => setEffectsCategoryFilter("leaders")}
                    className={`px-3 py-1 rounded-md font-semibold transition-colors flex items-center gap-1 ${
                      effectsCategoryFilter === "leaders"
                        ? "bg-amber-600 text-white shadow-sm"
                        : "text-amber-800 hover:text-amber-950 hover:bg-amber-50"
                    }`}
                  >
                    <span>👑 Leaders ({filteredLeadersEffects.length})</span>
                  </button>
                </div>

                {/* Leaders Sub-section Navigation */}
                {effectsCategoryFilter !== "general" && (
                  <div className="flex items-center gap-1 text-[11px] overflow-x-auto">
                    <span className="text-stone-400 font-medium hidden md:inline">Jump:</span>
                    <button
                      onClick={() => scrollToSection("leaders-standard")}
                      className="px-2 py-0.5 rounded bg-amber-100 hover:bg-amber-200 text-amber-900 font-semibold border border-amber-200 transition-colors shrink-0"
                    >
                      Standard ({leadersBySection["Standard Leaders"].length})
                    </button>
                    <button
                      onClick={() => scrollToSection("leaders-expert")}
                      className="px-2 py-0.5 rounded bg-purple-100 hover:bg-purple-200 text-purple-900 font-semibold border border-purple-200 transition-colors shrink-0"
                    >
                      Expert ({leadersBySection["Expert Leaders"].length})
                    </button>
                    <button
                      onClick={() => scrollToSection("leaders-cities")}
                      className="px-2 py-0.5 rounded bg-stone-200 hover:bg-stone-300 text-stone-900 font-semibold border border-stone-300 transition-colors shrink-0"
                    >
                      Cities ({leadersBySection["Bonus Cities Leaders"].length})
                    </button>
                    <button
                      onClick={() => scrollToSection("leaders-wonders")}
                      className="px-2 py-0.5 rounded bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-semibold border border-emerald-200 transition-colors shrink-0"
                    >
                      Wonders ({leadersBySection["Wonder Effects"].length})
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* No Results Empty State */}
            {((effectsCategoryFilter === "all" && filteredGeneralEffects.length === 0 && filteredLeadersEffects.length === 0) ||
              (effectsCategoryFilter === "general" && filteredGeneralEffects.length === 0) ||
              (effectsCategoryFilter === "leaders" && filteredLeadersEffects.length === 0)) && (
              <Card className="border-stone-200 shadow-md bg-white p-8 text-center max-w-md mx-auto my-6">
                <HelpCircle className="w-10 h-10 text-stone-300 mx-auto mb-3" />
                <h3 className="text-base font-bold text-stone-850 mb-1">No matching effects found</h3>
                <p className="text-xs text-stone-500 mb-3">Try searching for other terms like "coins", "science", "purple", or "defeat".</p>
                <Button variant="outline" size="sm" onClick={() => setEffectsSearchQuery("")}>
                  Clear Search
                </Button>
              </Card>
            )}

            {/* GENERAL GAME EFFECTS SECTION */}
            {effectsCategoryFilter !== "leaders" && filteredGeneralEffects.length > 0 && (
              <section id="general-effects" className="scroll-mt-36 space-y-3">
                <div className="flex items-center justify-between pb-2 border-b border-stone-300/60">
                  <div className="flex items-center gap-2">
                    <span className="text-xl">📜</span>
                    <h2 className="text-xl font-bold text-stone-900">General Game & Expansion Effects</h2>
                    <span className="text-xs bg-stone-200 text-stone-700 px-2 py-0.5 rounded-full font-bold">
                      {filteredGeneralEffects.length}
                    </span>
                  </div>
                  {effectsCategoryFilter === "all" && (
                    <button
                      onClick={() => scrollToSection("leaders-effects")}
                      className="text-xs text-amber-700 hover:text-amber-900 font-bold flex items-center gap-1 group"
                    >
                      <span>Jump to Leaders Effects</span>
                      <span className="group-hover:translate-y-0.5 transition-transform">↓</span>
                    </button>
                  )}
                </div>

                <div className="flex flex-col space-y-1.5">
                  {filteredGeneralEffects.map((effect, idx) => (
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

            {/* LEADERS EXPANSION EFFECTS SECTION */}
            {effectsCategoryFilter !== "general" && filteredLeadersEffects.length > 0 && (
              <section id="leaders-effects" className="scroll-mt-36 mt-10 space-y-6">
                {/* Section Hero Banner */}
                <div className="bg-gradient-to-r from-amber-600 via-yellow-600 to-amber-700 rounded-2xl p-5 sm:p-6 text-white shadow-lg relative overflow-hidden">
                  <div className="absolute right-3 -bottom-4 text-8xl opacity-15 select-none pointer-events-none">
                    👑
                  </div>
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-2xl">👑</span>
                      <span className="text-xs uppercase font-extrabold tracking-wider bg-black/25 text-amber-100 px-2.5 py-0.5 rounded-full">
                        Expansion Effects Dictionary
                      </span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white mb-2">
                      Leaders Expansion Effects
                    </h2>
                    <p className="text-amber-100/90 text-sm sm:text-base max-w-2xl leading-relaxed">
                      Complete reference of special symbols and abilities from all Standard, Expert, Bonus Cities Leader cards and Wonder boards (Roma).
                    </p>
                    
                    {/* Quick Section Anchor Pills */}
                    <div className="flex flex-wrap items-center gap-2 mt-4 pt-4 border-t border-white/20">
                      <span className="text-xs font-semibold text-amber-100">Subsections:</span>
                      <button
                        onClick={() => scrollToSection("leaders-standard")}
                        className="px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm"
                      >
                        Standard Leaders ({leadersBySection["Standard Leaders"].length})
                      </button>
                      <button
                        onClick={() => scrollToSection("leaders-expert")}
                        className="px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm"
                      >
                        Expert Leaders ({leadersBySection["Expert Leaders"].length})
                      </button>
                      <button
                        onClick={() => scrollToSection("leaders-cities")}
                        className="px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm"
                      >
                        Bonus Cities Leaders ({leadersBySection["Bonus Cities Leaders"].length})
                      </button>
                      <button
                        onClick={() => scrollToSection("leaders-wonders")}
                        className="px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 text-white text-xs font-bold transition-colors backdrop-blur-sm"
                      >
                        Wonder Effects ({leadersBySection["Wonder Effects"].length})
                      </button>
                    </div>
                  </div>
                </div>

                {/* 1. Standard Leaders Sub-section */}
                {leadersBySection["Standard Leaders"].length > 0 && (
                  <div id="leaders-standard" className="scroll-mt-36 space-y-3">
                    <div className="flex items-center gap-2 pb-2 border-b border-amber-300">
                      <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                      <h3 className="text-lg sm:text-xl font-black text-amber-950">
                        Standard Leaders Effects
                      </h3>
                      <span className="text-xs bg-amber-100 text-amber-900 border border-amber-200 px-2 py-0.5 rounded-full font-bold">
                        {leadersBySection["Standard Leaders"].length}
                      </span>
                    </div>
                    <div className="flex flex-col space-y-2">
                      {leadersBySection["Standard Leaders"].map((effect, idx) => (
                        <div key={idx} className="bg-white border border-stone-200 rounded-xl shadow-sm flex flex-row items-stretch overflow-hidden hover:border-amber-400 hover:shadow-md transition-all">
                          <div className="bg-stone-50/70 p-2 sm:p-3 border-r border-stone-100 flex items-center justify-center w-[110px] sm:w-[150px] shrink-0">
                            <div className="relative w-20 h-16 sm:w-28 sm:h-20 flex items-center justify-center">
                              <Image
                                src={effect.images[0]}
                                alt="Standard Leader Effect"
                                fill
                                className="object-contain p-1"
                                unoptimized
                              />
                            </div>
                          </div>
                          <div className="p-3 sm:p-5 flex flex-col justify-center flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-200">
                                Standard Leader
                              </span>
                            </div>
                            <p className="text-xs sm:text-base text-stone-850 leading-relaxed font-medium">
                              {effect.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. Expert Leaders Sub-section */}
                {leadersBySection["Expert Leaders"].length > 0 && (
                  <div id="leaders-expert" className="scroll-mt-36 space-y-3 pt-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-purple-300">
                      <span className="w-3 h-3 rounded-full bg-purple-600 inline-block" />
                      <h3 className="text-lg sm:text-xl font-black text-purple-950">
                        Expert Leaders Effects
                      </h3>
                      <span className="text-xs bg-purple-100 text-purple-900 border border-purple-200 px-2 py-0.5 rounded-full font-bold">
                        {leadersBySection["Expert Leaders"].length}
                      </span>
                    </div>
                    <div className="flex flex-col space-y-2">
                      {leadersBySection["Expert Leaders"].map((effect, idx) => (
                        <div key={idx} className="bg-white border border-stone-200 rounded-xl shadow-sm flex flex-row items-stretch overflow-hidden hover:border-purple-400 hover:shadow-md transition-all">
                          <div className="bg-stone-50/70 p-2 sm:p-3 border-r border-stone-100 flex items-center justify-center w-[110px] sm:w-[150px] shrink-0">
                            <div className="relative w-20 h-16 sm:w-28 sm:h-20 flex items-center justify-center">
                              <Image
                                src={effect.images[0]}
                                alt="Expert Leader Effect"
                                fill
                                className="object-contain p-1"
                                unoptimized
                              />
                            </div>
                          </div>
                          <div className="p-3 sm:p-5 flex flex-col justify-center flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-purple-100 text-purple-900 border border-purple-200">
                                Expert Leader
                              </span>
                            </div>
                            <p className="text-xs sm:text-base text-stone-850 leading-relaxed font-medium">
                              {effect.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. Bonus Cities Leaders Sub-section */}
                {leadersBySection["Bonus Cities Leaders"].length > 0 && (
                  <div id="leaders-cities" className="scroll-mt-36 space-y-3 pt-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-stone-400">
                      <span className="w-3 h-3 rounded-full bg-stone-800 inline-block" />
                      <h3 className="text-lg sm:text-xl font-black text-stone-900">
                        Bonus Cities Leaders Effects
                      </h3>
                      <span className="text-xs bg-stone-200 text-stone-900 border border-stone-300 px-2 py-0.5 rounded-full font-bold">
                        {leadersBySection["Bonus Cities Leaders"].length}
                      </span>
                    </div>
                    <p className="text-xs text-stone-500">
                      Note: These cards are only used when playing with both the Leaders and Cities expansions.
                    </p>
                    <div className="flex flex-col space-y-2">
                      {leadersBySection["Bonus Cities Leaders"].map((effect, idx) => (
                        <div key={idx} className="bg-white border border-stone-200 rounded-xl shadow-sm flex flex-row items-stretch overflow-hidden hover:border-stone-500 hover:shadow-md transition-all">
                          <div className="bg-stone-50/70 p-2 sm:p-3 border-r border-stone-100 flex items-center justify-center w-[110px] sm:w-[150px] shrink-0">
                            <div className="relative w-20 h-16 sm:w-28 sm:h-20 flex items-center justify-center">
                              <Image
                                src={effect.images[0]}
                                alt="Bonus Cities Leader Effect"
                                fill
                                className="object-contain p-1"
                                unoptimized
                              />
                            </div>
                          </div>
                          <div className="p-3 sm:p-5 flex flex-col justify-center flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-stone-800 text-stone-100 border border-stone-900">
                                Cities Leader
                              </span>
                            </div>
                            <p className="text-xs sm:text-base text-stone-850 leading-relaxed font-medium">
                              {effect.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. Wonder Effects Sub-section */}
                {leadersBySection["Wonder Effects"].length > 0 && (
                  <div id="leaders-wonders" className="scroll-mt-36 space-y-3 pt-4">
                    <div className="flex items-center gap-2 pb-2 border-b border-emerald-300">
                      <span className="w-3 h-3 rounded-full bg-emerald-600 inline-block" />
                      <h3 className="text-lg sm:text-xl font-black text-emerald-950">
                        Wonder Effects & Roma
                      </h3>
                      <span className="text-xs bg-emerald-100 text-emerald-900 border border-emerald-200 px-2 py-0.5 rounded-full font-bold">
                        {leadersBySection["Wonder Effects"].length}
                      </span>
                    </div>
                    <div className="flex flex-col space-y-2">
                      {leadersBySection["Wonder Effects"].map((effect, idx) => (
                        <div key={idx} className="bg-white border border-stone-200 rounded-xl shadow-sm flex flex-row items-stretch overflow-hidden hover:border-emerald-400 hover:shadow-md transition-all">
                          <div className="bg-stone-50/70 p-2 sm:p-3 border-r border-stone-100 flex items-center justify-center w-[110px] sm:w-[150px] shrink-0">
                            <div className="relative w-20 h-16 sm:w-28 sm:h-20 flex items-center justify-center">
                              <Image
                                src={effect.images[0]}
                                alt="Wonder Leader Effect"
                                fill
                                className="object-contain p-1"
                                unoptimized
                              />
                            </div>
                          </div>
                          <div className="p-3 sm:p-5 flex flex-col justify-center flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-200">
                                Wonder Ability
                              </span>
                            </div>
                            <p className="text-xs sm:text-base text-stone-850 leading-relaxed font-medium">
                              {effect.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}
          </TabsContent>

          {/* Card Distributions Tab */}
          <TabsContent value="distributions" className="space-y-6">
            {/* Top Control Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/80 backdrop-blur-sm p-4 rounded-xl border border-stone-200 shadow-md">
              <div>
                <h2 className="text-xl font-bold text-stone-850">Card Distribution List</h2>
                <p className="text-sm text-stone-500">Exact number of copies of each card currently in the deck.</p>
              </div>
              <div className="flex items-center gap-2 bg-stone-50 p-1 rounded-lg border border-stone-200 shadow-sm shrink-0">
                <Users className="w-4 h-4 text-stone-400 ml-2" />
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

            {/* Three Separate Boxes for Ages */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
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
                          {cardsByAge[age as 1|2|3].map((card, idx) => (
                            <li key={idx} className={`flex items-center px-4 py-1.5 rounded-lg border shadow-sm ${getTypeColor(card.type)}`}>
                              <span className="font-semibold text-[15px] w-[140px] sm:w-[160px] shrink-0 leading-tight pr-1">{card.name}</span>
                              <div className="flex flex-1 justify-center items-center">
                                {renderCardImages(card.name, "h-7 sm:h-8 w-auto object-contain shrink-0")}
                              </div>
                              <span className="flex items-center justify-center bg-white/50 border border-black/10 font-black rounded-full w-7 h-7 text-sm shadow-inner shrink-0 ml-2">
                                x{card.copies}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </CollapsibleContent>
                  </Collapsible>
                </Card>
              ))}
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
