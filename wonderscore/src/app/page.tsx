"use client";
import { useSession, signOut } from "next-auth/react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { User, BarChart2, LogOut, Sun, MoonStar, HelpCircle, Trophy } from "lucide-react";
import FreeplayTab from "@/components/game/FreeplayTab";
import DayNightTab from "@/components/game/DayNightTab";

export default function HomePage() {
  const { data: session, status } = useSession();
  const [guestReady, setGuestReady] = useState(false);
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/auth/register");
    } else if (status === "authenticated") {
      setGuestReady(true);
    }
  }, [status, router]);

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
      <header className="sticky top-0 z-40 bg-gradient-to-r from-stone-800 to-stone-900 text-white shadow-xl">
        <div className="max-w-5xl mx-auto px-4 py-2 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center">
            <Image src="/logo.png" alt="7 Wonders Score" height={44} width={140} className="object-contain" priority />
          </div>
          <div className="flex items-center gap-2">
            {isGuest ? (
              <div className="flex items-center gap-2">
                <span className="text-sm text-stone-300 hidden sm:block">Playing as Guest</span>
                <Link href="/help">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white">
                    <HelpCircle className="w-5 h-5" />
                  </Button>
                </Link>
                <Link href="/profile">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white">
                    <BarChart2 className="w-4 h-4 sm:mr-1" />
                    <span className="hidden sm:inline">Stats</span>
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm" className="border border-white/30 text-white hover:bg-white/10 hover:text-white">
                    Sign In
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link href="/help">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white">
                    <HelpCircle className="w-5 h-5" />
                  </Button>
                </Link>
                <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10 hover:text-white flex items-center gap-2">
                    <Image src="/logo.png" alt="" height={28} width={90} className="object-contain hidden sm:block" />
                    <User className="w-4 h-4" />
                    <span className="hidden sm:inline text-sm">{displayName}</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem asChild>
                    <Link href="/help" className="flex items-center gap-2 cursor-pointer">
                      <HelpCircle className="w-4 h-4" /> Help & Rules
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/profile" className="flex items-center gap-2 cursor-pointer">
                      <BarChart2 className="w-4 h-4" /> My Stats & History
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => signOut({ callbackUrl: "/" })} className="flex items-center gap-2 text-red-600">
                    <LogOut className="w-4 h-4" /> Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
              </div>
            )}
          </div>
        </div>
      </header>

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
