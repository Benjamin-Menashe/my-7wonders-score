"use client";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Sun, MoonStar, Trophy, Users } from "lucide-react";
import FreeplayTab from "@/components/game/FreeplayTab";
import DayNightTab from "@/components/game/DayNightTab";
import TeamsTab from "@/components/game/TeamsTab";
import Header from "@/components/layout/Header";

/**
 * Returns a stable per-browser client ID for localStorage namespacing.
 * Each browser/profile gets its own ID, stored under '7w-client-id'.
 */
function getOrCreateClientId(): string {
  const KEY = "7w-client-id";
  let id = localStorage.getItem(KEY);
  if (!id) {
    id = crypto.randomUUID();
    localStorage.setItem(KEY, id);
  }
  return id;
}

export default function HomePage() {
  const { data: session, status } = useSession();
  const [guestReady, setGuestReady] = useState(false);
  const [clientId, setClientId] = useState<string | null>(null);

  useEffect(() => {
    // Generate stable client ID on mount (client-side only)
    setClientId(getOrCreateClientId());
  }, []);

  useEffect(() => {
    if (status === "unauthenticated") {
      fetch("/api/guest", { method: "POST" }).then(() => setGuestReady(true));
    } else if (status === "authenticated") {
      setGuestReady(true);
    }
  }, [status]);

  const isGuest = status === "unauthenticated";
  const displayName = session?.user?.displayName || session?.user?.name || "Guest";

  // Use the session userId for authenticated users, or the stable clientId for guests
  const storageUserId = session?.user?.id || clientId;

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-stone-800 to-stone-900">
        <div className="text-white text-xl animate-pulse">Loading…</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#FDF5F0] via-[#F8E8E0] to-[#FDF5F0]">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-2 py-4">
        <Tabs defaultValue="freeplay" className="w-full">
          <TabsList className="w-full grid grid-cols-3 mb-4 bg-stone-100 border border-stone-200">
            <TabsTrigger value="freeplay"
              className="flex items-center justify-center gap-1.5 sm:gap-2 data-[state=active]:bg-[#5D4037] data-[state=active]:text-white font-medium text-xs sm:text-sm py-2">
              <Trophy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Freeplay</span>
            </TabsTrigger>
            <TabsTrigger value="daynight"
              className="flex items-center justify-center gap-1.5 sm:gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-sky-700 data-[state=active]:to-slate-800 data-[state=active]:text-white font-medium text-xs sm:text-sm py-2">
              <Sun className="w-3.5 h-3.5 sm:w-4 sm:h-4" /><span className="text-[10px]">/</span><MoonStar className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Day & Night</span>
            </TabsTrigger>
            <TabsTrigger value="teams"
              className="flex items-center justify-center gap-1.5 sm:gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-amber-700 data-[state=active]:to-amber-900 data-[state=active]:text-white font-medium text-xs sm:text-sm py-2">
              <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Teams</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="freeplay" forceMount className="data-[state=inactive]:hidden">
            {guestReady && storageUserId && (
              <FreeplayTab
                isGuest={isGuest}
                userId={session?.user?.id}
                storageKey={`freeplay-${storageUserId}`}
                defaultPlayerName={isGuest ? "Guest" : displayName}
              />
            )}
          </TabsContent>
          <TabsContent value="daynight" forceMount className="data-[state=inactive]:hidden">
            {guestReady && storageUserId && (
              <DayNightTab
                isGuest={isGuest}
                userId={session?.user?.id}
                storageKey={`daynight-${storageUserId}`}
                defaultPlayerName={isGuest ? "Guest" : displayName}
              />
            )}
          </TabsContent>
          <TabsContent value="teams" forceMount className="data-[state=inactive]:hidden">
            {guestReady && storageUserId && (
              <TeamsTab
                isGuest={isGuest}
                userId={session?.user?.id}
                storageKey={`teams-${storageUserId}`}
                defaultPlayerName={isGuest ? "Guest" : displayName}
              />
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}

