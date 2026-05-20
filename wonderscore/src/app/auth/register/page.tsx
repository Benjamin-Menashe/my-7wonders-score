"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { UserPlus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function RegisterPage() {
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirm) {
      toast({ title: "Passwords don't match", variant: "destructive" });
      return;
    }
    if (password.length < 6) {
      toast({ title: "Password too short", description: "Minimum 6 characters", variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, displayName }),
      });
      const data = await res.json();
      if (!res.ok) {
        toast({ title: "Registration failed", description: data.error, variant: "destructive" });
        return;
      }
      // Auto sign-in after registration
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) {
        toast({ title: "Account created", description: "Please sign in.", variant: "default" });
        router.push("/auth/login");
      } else {
        router.push("/");
      }
    } catch {
      toast({ title: "Error", description: "Something went wrong.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-top sm:bg-center bg-no-repeat sm:scale-105 animate-pulse-slow"
        style={{ backgroundImage: "url('/background_login.png')" }}
      >
        <div className="absolute inset-0 bg-black/20 backdrop-blur-[1px] sm:bg-black/50 sm:backdrop-blur-[3px]" />
      </div>

      {/* Decorative elements for 'Beautiful' Gold/Silver look - Optimized for Mobile */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden z-0">
        <div className="absolute top-[-10%] left-[-10%] sm:top-[-15%] sm:left-[-15%] w-[80%] h-[80%] sm:w-[70%] sm:h-[70%] rounded-full bg-[#D4AF37] opacity-20 blur-[100px] sm:blur-[160px]" />
        <div className="absolute bottom-[-10%] right-[-10%] sm:bottom-[-15%] sm:right-[-15%] w-[80%] h-[80%] sm:w-[70%] sm:h-[70%] rounded-full bg-[#E5E7EB] opacity-15 blur-[100px] sm:blur-[160px]" />
      </div>

      <div className="w-full max-w-md relative z-10">
        <div className="text-center mb-4">
          <div className="text-5xl mb-2 drop-shadow-[0_0_15px_rgba(212,175,55,0.4)]">🏛️</div>
          <h1 className="text-2xl font-black text-white tracking-tight drop-shadow-md uppercase">Join the game</h1>
          <p className="text-stone-300 mt-0.5 font-bold tracking-widest uppercase text-[10px]">Track your achievements</p>
        </div>

        <Card className="border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-white">
          <CardHeader className="py-4">
            <CardTitle className="text-xl font-black tracking-tight text-white text-center">Create Account</CardTitle>
            <CardDescription className="text-stone-300/80 text-center text-xs">Start your journey today</CardDescription>
          </CardHeader>
          <CardContent className="pb-6">
            <form onSubmit={handleRegister} className="space-y-2.5">
              <div>
                <Label htmlFor="displayName" className="text-stone-200 font-medium text-xs">Display Name</Label>
                <Input id="displayName" value={displayName} onChange={(e) => setDisplayName(e.target.value)} placeholder="Your name" className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-stone-500 focus:ring-1 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37]/50 transition-all h-9" />
              </div>
              <div>
                <Label htmlFor="email" className="text-stone-200 font-medium text-xs">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-stone-500 focus:ring-1 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37]/50 transition-all h-9" />
              </div>
              <div>
                <Label htmlFor="password" className="text-stone-200 font-medium text-xs">Password</Label>
                <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min 6 characters" required className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-stone-500 focus:ring-1 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37]/50 transition-all h-9" />
              </div>
              <div>
                <Label htmlFor="confirm" className="text-stone-200 font-medium text-xs">Confirm Password</Label>
                <Input id="confirm" type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="••••••••" required className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-stone-500 focus:ring-1 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37]/50 transition-all h-9" />
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:scale-[1.02] active:scale-[0.98] transition-all text-black font-black shadow-xl shadow-amber-900/20 py-5 text-base rounded-xl mt-2">
                <UserPlus className="w-4 h-4 mr-2" />
                {loading ? "Creating account…" : "Create Account"}
              </Button>
            </form>

            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold"><span className="px-3 bg-transparent text-stone-400">or</span></div>
            </div>
            <Button type="button" variant="outline" onClick={() => signIn("google", { callbackUrl: "/" })} className="w-full bg-white text-black hover:bg-stone-200 font-bold py-5 rounded-xl h-auto border-0">
              <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
              </svg>
              Sign up with Google
            </Button>

            <p className="text-center text-xs text-stone-400 mt-5">
              Already have an account?{" "}
              <Link href="/auth/login" className="text-[#D4AF37] hover:text-[#C5A028] font-black hover:underline transition-all">Sign in</Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
