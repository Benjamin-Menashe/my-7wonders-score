"use client";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Sun, MoonStar, Trophy } from "lucide-react";
import FreeplayTab from "@/components/game/FreeplayTab";
import DayNightTab from "@/components/game/DayNightTab";
import Header from "@/components/layout/Header";

export default function HomePage() {
  const { data: session, status } = useSession();
  const [guestReady, setGuestReady] = useState(false);

  useEffect(() => {
    if (status === "unauthenticated") {
      fetch("/api/guest", { method: "POST" }).then(() => setGuestReady(true));
    } else if (status === "authenticated") {
      setGuestReady(true);
    }
  }, [status]);

  const isGuest = status === "unauthenticated";
  const displayName = session?.user?.displayName || session?.user?.name || "Guest";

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
          <TabsList className="w-full grid grid-cols-2 mb-4 bg-stone-100 border border-stone-200">
            <TabsTrigger value="freeplay"
              className="flex items-center gap-2 data-[state=active]:bg-[#5D4037] data-[state=active]:text-white font-medium">
              <Trophy className="w-4 h-4" />
              Freeplay
            </TabsTrigger>
            <TabsTrigger value="daynight"
              className="flex items-center gap-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-sky-700 data-[state=active]:to-slate-800 data-[state=active]:text-white font-medium">
              <Sun className="w-4 h-4" /><span>/</span><MoonStar className="w-4 h-4" />
              Day & Night
            </TabsTrigger>
          </TabsList>

          <TabsContent value="freeplay" forceMount className="data-[state=inactive]:hidden">
            {guestReady && (
              <FreeplayTab
                isGuest={isGuest}
                userId={session?.user?.id}
                defaultPlayerName={isGuest ? "Guest" : displayName}
              />
            )}
          </TabsContent>
          <TabsContent value="daynight" forceMount className="data-[state=inactive]:hidden">
            {guestReady && (
              <DayNightTab
                isGuest={isGuest}
                userId={session?.user?.id}
                defaultPlayerName={isGuest ? "Guest" : displayName}
              />
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
