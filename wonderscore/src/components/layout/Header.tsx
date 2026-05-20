"use client";
import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { HelpCircle, BarChart2, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { data: session, status } = useSession();
  const isGuest = status === "unauthenticated";
  
  const displayName = isGuest ? "Guest" : (session?.user?.displayName || session?.user?.name || "Guest");

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-stone-800 to-stone-900 text-white shadow-xl">
      <div className="max-w-6xl mx-auto px-2 sm:px-4 py-2 flex items-center justify-between">
        {/* Left - Logo */}
        <div className="flex items-center shrink-0 w-24 sm:w-auto">
          <Link href="/">
            <Image src="/logo.png" alt="7 Wonders Score" height={44} width={140} className="object-contain w-full sm:w-[140px] sm:h-[44px]" priority />
          </Link>
        </div>

        {/* Middle - Name */}
        <div className="flex-1 flex justify-center min-w-0">
          <span className="text-sm sm:text-base font-bold truncate px-2 text-stone-100">
            {status === "loading" ? "..." : displayName}
          </span>
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-0.5 sm:gap-2 shrink-0 justify-end">
          <Link href="/help">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white h-8 w-8 sm:h-9 sm:w-9" title="Help & Rules">
              <HelpCircle className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </Link>
          <Link href="/profile">
            <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white h-8 w-8 sm:h-9 sm:w-9" title="My Profile">
              <BarChart2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          </Link>
          {isGuest ? (
            <Link href="/auth/login">
              <Button variant="ghost" size="sm" className="border border-white/30 text-white hover:bg-white/10 hover:text-white h-7 sm:h-8 text-[10px] sm:text-sm px-2 sm:px-3 ml-0.5 sm:ml-1">
                Sign In
              </Button>
            </Link>
          ) : (
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => signOut({ callbackUrl: "/" })}
              className="text-white hover:bg-red-500/20 hover:text-red-400 h-8 w-8 sm:h-9 sm:w-9 ml-0.5 sm:ml-1"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4 sm:w-5 sm:h-5" />
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
