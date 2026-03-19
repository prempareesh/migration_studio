"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, ArrowRight, Lock, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      router.push("/dashboard/workspace");
    }, 1200);
  };

  return (
    <main className="min-h-screen flex items-center justify-center animated-gradient-bg p-4 relative overflow-hidden">
      {/* Abstract Background Shapes */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-[128px] pointer-events-none opacity-60" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px] pointer-events-none opacity-50" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md relative z-10"
      >
        <div className="glass-card rounded-2xl shadow-2xl overflow-hidden border border-white/5 backdrop-blur-xl bg-black/40">
          <div className="p-8 text-center space-y-2 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/10 to-transparent opacity-30 pointer-events-none" />
            <div className="w-16 h-16 mx-auto bg-primary/20 rounded-2xl flex items-center justify-center border border-primary/30 mb-6 shadow-[0_0_30px_rgba(var(--primary),0.3)]">
              <Sparkles className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-3xl font-bold tracking-tight text-white mb-1">KRIPYA</h1>
            <p className="text-primary font-medium tracking-wide text-sm">AI Migration Studio</p>
            <p className="text-muted-foreground text-sm mt-4">Enterprise XML Migration Platform</p>
          </div>

          <div className="p-8 pt-2">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-zinc-300 ml-1 text-xs uppercase tracking-wider font-semibold">Work Email</Label>
                <div className="relative group">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="engineer@kripya.com"
                    className="pl-10 bg-black/40 border-white/10 focus-visible:ring-primary/50 focus-visible:border-primary/50 text-white placeholder:text-zinc-600 h-11 transition-all"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between px-1">
                  <Label htmlFor="password" className="text-zinc-300 text-xs uppercase tracking-wider font-semibold">Password</Label>
                  <a href="#" className="text-xs text-primary hover:text-primary/80 transition-colors">Forgot password?</a>
                </div>
                <div className="relative group">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
                  <Input 
                    id="password" 
                    type="password" 
                    placeholder="••••••••"
                    className="pl-10 bg-black/40 border-white/10 focus-visible:ring-primary/50 focus-visible:border-primary/50 text-white placeholder:text-zinc-600 h-11 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="pt-4">
                <Button 
                  type="submit" 
                  className="w-full h-11 text-sm font-semibold shadow-[0_0_20px_rgba(var(--primary),0.25)] hover:shadow-[0_0_30px_rgba(var(--primary),0.5)] transition-all bg-primary hover:bg-primary/90 text-primary-foreground group"
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <div className="flex items-center gap-2">
                      <span className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                      Authenticating Server...
                    </div>
                  ) : (
                    <div className="flex items-center justify-center gap-2">
                      Login with Kripya
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </div>
                  )}
                </Button>
              </div>
            </form>

            <div className="mt-8 text-center text-sm text-muted-foreground">
              Don't have an account? <a href="#" className="text-foreground hover:text-primary transition-colors font-medium ml-1">Request access</a>
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
