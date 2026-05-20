"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, LogIn } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const result = await signIn("credentials", { email, password, redirect: false });
      if (result?.error) {
        toast({ title: "Login failed", description: "Invalid email or password.", variant: "destructive" });
      } else {
        router.push("/");
      }
    } catch {
      toast({ title: "Error", description: "Something went wrong.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  const handleGuestPlay = async () => {
    await fetch("/api/guest", { method: "POST" });
    router.push("/");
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
        <div className="text-center mb-4 flex flex-col items-center">
          <img src="/logo.png" alt="7 Wonders Score" className="h-16 object-contain mb-2 drop-shadow-[0_0_15px_rgba(212,175,55,0.4)] brightness-125" />
          <p className="text-stone-300 mt-0.5 font-bold tracking-widest uppercase text-[10px]">Track your achievements</p>
        </div>

        <Card className="border border-white/20 bg-white/10 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] text-white">
          <CardHeader className="py-4">
            <CardTitle className="text-2xl font-black tracking-tight text-white text-center">Welcome back</CardTitle>
            <CardDescription className="text-stone-300/80 text-center text-xs">Sign in to your account</CardDescription>
          </CardHeader>
          <CardContent className="pb-6">
            <form onSubmit={handleLogin} className="space-y-3">
              <div>
                <Label htmlFor="email" className="text-stone-200 font-medium text-xs">Email</Label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" required className="mt-1 bg-white/5 border-white/10 text-white placeholder:text-stone-500 focus:ring-1 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37]/50 transition-all h-9" />
              </div>
              <div>
                <Label htmlFor="password" className="text-stone-200 font-medium text-xs">Password</Label>
                <div className="relative mt-1">
                  <Input id="password" type={showPass ? "text" : "password"} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" required className="bg-white/5 border-white/10 text-white placeholder:text-stone-500 focus:ring-1 focus:ring-[#D4AF37]/50 focus:border-[#D4AF37]/50 transition-all h-9" />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white transition-colors">
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
              <Button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-[#D4AF37] to-[#C5A028] hover:scale-[1.02] active:scale-[0.98] transition-all text-black font-black shadow-xl shadow-amber-900/20 py-5 text-base rounded-xl mt-1">
                <LogIn className="w-4 h-4 mr-2" />
                {loading ? "Signing in…" : "Sign In"}
              </Button>
            </form>
            <div className="relative my-5">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10" /></div>
              <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold"><span className="px-3 bg-transparent text-stone-400">or</span></div>
            </div>
            <Button variant="ghost" onClick={handleGuestPlay} className="w-full border border-white/10 bg-white/5 hover:bg-white/10 text-stone-200 font-bold py-5 rounded-xl h-auto">
              Continue as Guest
            </Button>
            <p className="text-center text-xs text-stone-400 mt-5">
              Don't have an account?{" "}
              <Link href="/auth/register" className="text-[#D4AF37] hover:text-[#C5A028] font-black hover:underline transition-all">
                Sign up
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
