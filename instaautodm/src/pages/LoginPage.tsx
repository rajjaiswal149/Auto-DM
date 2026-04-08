import React from "react";
import { motion } from "motion/react";
import { Instagram, ArrowRight, Shield, Zap, BarChart3, Bot } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { auth } from "../lib/firebase";
import { signInWithPopup, GoogleAuthProvider } from "firebase/auth";
import { toast } from "sonner";

export default function LoginPage() {
  const handleGoogleLogin = async () => {
    try {
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      toast.success("Successfully signed in!");
    } catch (error) {
      console.error("Login error:", error);
      toast.error("Failed to sign in. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-purple-600/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-pink-600/20 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-5xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Side: Branding & Features */}
        <div className="space-y-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-purple-600 to-pink-500 flex items-center justify-center text-white shadow-xl shadow-purple-500/20">
              <Instagram size={28} />
            </div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-pink-500">
              InstaAuto
            </h1>
          </div>

          <div className="space-y-4">
            <h2 className="text-5xl font-extrabold leading-tight tracking-tight">
              Automate your <br />
              <span className="text-purple-500">Instagram DMs</span> <br />
              with AI.
            </h2>
            <p className="text-slate-400 text-lg max-w-md">
              The most powerful automation platform for creators and businesses. 
              Scale your engagement without lifting a finger.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {[
              { icon: Zap, label: "Auto Welcome", desc: "Greet new followers instantly" },
              { icon: Bot, label: "AI Smart Reply", desc: "Context-aware AI responses" },
              { icon: BarChart3, label: "Deep Analytics", desc: "Track your growth & ROI" },
              { icon: Shield, label: "Safe & Secure", desc: "Follows API rate limits" },
            ].map((feature, i) => (
              <div key={i} className="space-y-2">
                <div className="flex items-center gap-2 text-purple-500">
                  <feature.icon size={18} />
                  <span className="font-semibold text-sm">{feature.label}</span>
                </div>
                <p className="text-xs text-slate-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Login Form */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-slate-800 bg-slate-900/50 backdrop-blur-xl p-8 shadow-2xl">
            <CardContent className="p-0 space-y-6">
              <div className="space-y-2 text-center">
                <h3 className="text-2xl font-bold">Welcome Back</h3>
                <p className="text-slate-400 text-sm">Sign in to manage your automation</p>
              </div>

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="name@example.com" className="bg-slate-950 border-slate-800 rounded-xl h-12" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <button className="text-xs text-purple-500 hover:underline">Forgot password?</button>
                  </div>
                  <Input id="password" type="password" className="bg-slate-950 border-slate-800 rounded-xl h-12" />
                </div>
                <Button 
                  onClick={handleGoogleLogin}
                  className="w-full h-12 bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 text-white border-none rounded-xl font-bold text-lg shadow-lg shadow-purple-500/20 group"
                >
                  Sign In
                  <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t border-slate-800" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-slate-900 px-2 text-slate-500">Or continue with</span>
                </div>
              </div>

              <Button 
                variant="outline" 
                className="w-full h-12 border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 rounded-xl gap-3"
                onClick={handleGoogleLogin}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
              </Button>

              <p className="text-center text-sm text-slate-500">
                Don't have an account? <button className="text-purple-500 hover:underline">Sign up</button>
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
