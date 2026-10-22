"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { HelpCircle, BarChart2, ArrowLeft, SlidersHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Header() {
  const { data: session, status } = useSession();
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isGuest = status === "unauthenticated";

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-stone-800 to-stone-900 text-white shadow-xl">
      <div className="max-w-6xl mx-auto px-2 sm:px-4 py-2 flex items-center justify-between">
        {/* Left - Logo or Back Arrow */}
        <div className="flex items-center shrink-0 w-24 sm:w-auto">
          {!isHome ? (
            <>
              {/* Mobile Back Arrow */}
              <Link href="/" className="sm:hidden flex items-center">
                <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 h-8 w-8" title="Back">
                  <ArrowLeft className="w-5 h-5" />
                </Button>
              </Link>
              {/* Desktop Logo */}
              <Link href="/" className="hidden sm:block">
                <Image src="/logo.png" alt="7 Wonders Score" height={44} width={140} className="object-contain sm:w-[140px] sm:h-[44px]" priority />
              </Link>
            </>
          ) : (
            <Link href="/">
              <Image src="/logo.png" alt="7 Wonders Score" height={44} width={140} className="object-contain w-full sm:w-[140px] sm:h-[44px]" priority />
            </Link>
          )}
        </div>

        {/* Right - Actions */}
        <div className="flex items-center gap-0.5 sm:gap-2 shrink-0 justify-end">
          <Link href="/setup">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`hover:bg-white/10 hover:text-white h-8 px-1.5 sm:px-2.5 flex items-center gap-1 sm:gap-1.5 font-semibold text-xs sm:text-sm ${
                pathname === "/setup" ? "text-amber-400 bg-white/5" : "text-white"
              }`} 
              title="Setup Guide"
            >
              <SlidersHorizontal className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Setup</span>
            </Button>
          </Link>
          <Link href="/help">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`hover:bg-white/10 hover:text-white h-8 px-1.5 sm:px-2.5 flex items-center gap-1 sm:gap-1.5 font-semibold text-xs sm:text-sm ${
                pathname === "/help" ? "text-amber-400 bg-white/5" : "text-white"
              }`} 
              title="Help & Rules"
            >
              <HelpCircle className="w-4 h-4 text-amber-400 shrink-0" />
              <span>Rules</span>
            </Button>
          </Link>
          <Link href="/profile">
            <Button 
              variant="ghost" 
              size="sm" 
              className={`hover:bg-white/10 hover:text-white h-8 px-1.5 sm:px-2.5 flex items-center gap-1 sm:gap-1.5 font-semibold text-xs sm:text-sm ${
                pathname === "/profile" ? "text-amber-400 bg-white/5" : "text-white"
              }`} 
              title="My Profile & Stats"
            >
              <BarChart2 className="w-4 h-4 text-amber-200/90 shrink-0" />
              <span>Stats</span>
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
              size="sm" 
              onClick={() => signOut({ callbackUrl: "https://my-7wonders-score.vercel.app/auth/login" })}
              className="border border-red-500/50 text-red-400 hover:bg-red-500/20 hover:text-red-300 h-7 sm:h-8 text-[10px] sm:text-sm px-2 sm:px-3 ml-0.5 sm:ml-1"
              title="Sign Out"
            >
              Sign Out
            </Button>
          )}
        </div>
      </div>
    </header>
  );
}
