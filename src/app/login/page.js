"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { 
  Zap, 
  Sparkles, 
  Mail, 
  Lock, 
  ArrowRight, 
  Globe, 
  ShieldCheck 
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function LoginPage() {
  const router = useRouter();
  const { setUser, addNotification } = useApp();

  const [isSignUp, setIsSignUp] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return;

    setLoading(true);
    // Simulate lightweight auth pipeline
    setTimeout(() => {
      setLoading(false);
      setUser({
        name: form.name || "Preet",
        email: form.email,
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        plan: "MindMesh Pro",
        authenticated: true
      });
      addNotification("success", `Successfully authenticated user: ${form.email}`);
      router.push("/dashboard");
    }, 1500);
  };

  const handleGoogleLogin = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setUser({
        name: "Preet",
        email: "preet@gmail.com",
        avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
        plan: "MindMesh Pro",
        authenticated: true
      });
      addNotification("success", "Successfully logged in via Google.");
      router.push("/dashboard");
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 flex items-center justify-center p-6 relative overflow-hidden font-sans">
      
      {/* Background glow node */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-indigo-500/5 blur-[120px] pointer-events-none" />

      {/* Primary visual glass container */}
      <div className="w-full max-w-4xl grid md:grid-cols-2 rounded-[32px] border border-white/5 bg-slate-950/40 backdrop-blur-xl overflow-hidden shadow-2xl relative">
        
        {/* Left Side: Illustrative AI block */}
        <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-b from-indigo-950/40 via-slate-950 to-slate-950 border-r border-white/5 relative">
          
          {/* Tag brand */}
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-tr from-indigo-500 to-violet-600 shadow-md">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-sm font-bold tracking-tight text-white">MindMesh AI</span>
          </div>

          {/* Core holographic message */}
          <div className="space-y-4">
            <span className="text-[9px] font-bold tracking-widest text-indigo-400 uppercase bg-indigo-500/10 px-2.5 py-1 rounded-md">Emotion-Aware Companion</span>
            <h2 className="text-2xl font-extrabold text-white leading-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-350">
              Synchronizing Productivity with Wellness.
            </h2>
            <p className="text-xs text-slate-400 leading-relaxed">
              Log daily emotional states, analyze stress constraints, run custom white noise Pomodoro timers, and let our supportive AI companion balance your focus.
            </p>
          </div>

          {/* Secure footer log */}
          <div className="flex items-center gap-1.5 text-[10px] text-slate-500">
            <ShieldCheck className="h-4 w-4 text-indigo-500" /> SECURE AUTH PIPELINE DIRECT TO LOCALSTORAGE
          </div>

        </div>

        {/* Right Side: Interactive Forms */}
        <div className="p-8 md:p-10 flex flex-col justify-center bg-slate-950/60">
          
          <div className="mb-8">
            <h3 className="text-xl font-extrabold text-white">{isSignUp ? "Create Workspace Node" : "Access Workspace Node"}</h3>
            <p className="text-xs text-slate-500 mt-1">
              {isSignUp ? "Configure your credentials to boot up MindMesh." : "Authenticate your profile parameters."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            
            {isSignUp && (
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Display Name</label>
                <input
                  type="text"
                  required
                  placeholder="Preet"
                  value={form.name}
                  onChange={(e) => setForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full p-3 bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            )}

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
                <input
                  type="email"
                  required
                  placeholder="preet@mindmesh.ai"
                  value={form.email}
                  onChange={(e) => setForm(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-2">Secure Password</label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-500" />
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 hover:border-white/20 rounded-2xl text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-bold text-white rounded-2xl shadow-lg transition disabled:opacity-50 flex items-center justify-center gap-1.5"
            >
              {loading ? "Authenticating..." : (
                <>
                  {isSignUp ? "Register & Enter Console" : "Enter Console"} <ArrowRight className="h-4 w-4" />
                </>
              )}
            </button>

          </form>

          {/* Divider line */}
          <div className="relative my-6 text-center">
            <hr className="border-white/5" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#030712] px-3.5 text-[9px] font-semibold text-slate-500 uppercase tracking-wider">Or Sync via SSO</span>
          </div>

          {/* Social Sign-in Google button */}
          <button
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-bold rounded-2xl flex items-center justify-center gap-2 hover:border-white/20 transition"
          >
            <Globe className="h-4 w-4" /> Connect via Google Login
          </button>

          {/* Toggle Switch */}
          <p className="text-center text-[10px] text-slate-500 mt-6 font-medium">
            {isSignUp ? "Already configured a node?" : "New to the mesh?"}{" "}
            <button 
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-indigo-400 hover:underline font-bold"
            >
              {isSignUp ? "Sign In" : "Sign Up"}
            </button>
          </p>

        </div>

      </div>

    </div>
  );
}
