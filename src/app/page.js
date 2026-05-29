"use client";

import React from "react";
import Link from "next/link";
import { 
  Zap, 
  Brain, 
  Smile, 
  Timer, 
  ShieldAlert, 
  ArrowRight, 
  Check, 
  Users, 
  FileText, 
  Sparkles,
  Globe
} from "lucide-react";

export default function LandingPage() {
  const features = [
    {
      title: "Emotion-Aware AI Companion",
      desc: "An intelligent productivity mentor that adjusts its communication style, suggestions, and schedules according to your stress, tiredness, and focus levels.",
      icon: Brain,
      gradient: "from-blue-500 to-indigo-500"
    },
    {
      title: "NLP Sentiment Analyzer",
      desc: "Monitors daily text patterns and keyboard sentiment logs to construct a highly personalized emotional dashboard, mapping fatigue alerts and energy spikes.",
      icon: Smile,
      gradient: "from-indigo-500 to-violet-500"
    },
    {
      title: "Burnout Risk Predictor",
      desc: "A machine learning inspired workload heuristic analyzing active hours completed, overdue high-priority items, and sleep data to pre-empt fatigue risks.",
      icon: ShieldAlert,
      gradient: "from-rose-500 to-orange-500"
    },
    {
      title: "Adaptive Task Scheduler",
      desc: "Instantly re-sequences your workflow with one click using 'AI Optimization'. Defer heavy items when fatigue is high, and prioritize deep work during energy bursts.",
      icon: Zap,
      gradient: "from-amber-500 to-orange-500"
    },
    {
      title: "Holographic Focus Arena",
      desc: "Pomodoro focus tracks integrated with dynamic distraction shielding, ambient relaxing audio, and automatic logging linked directly to your wellness score.",
      icon: Timer,
      gradient: "from-emerald-500 to-teal-500"
    },
    {
      title: "AI Study Planner",
      desc: "Submit any learning objective and let the system split your scope into lightweight daily schedules, matching focus allocations with rest intervals.",
      icon: Sparkles,
      gradient: "from-violet-500 to-fuchsia-500"
    }
  ];

  return (
    <div className="min-h-screen bg-[#030712] text-slate-100 font-sans selection:bg-indigo-500 selection:text-white relative overflow-hidden">
      
      {/* Dynamic Ambient Background Glows */}
      <div className="absolute top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-indigo-500/10 blur-[150px]" />
      <div className="absolute top-[40%] right-[-10%] h-[600px] w-[600px] rounded-full bg-violet-500/10 blur-[180px]" />
      <div className="absolute bottom-[-10%] left-[20%] h-[500px] w-[500px] rounded-full bg-blue-500/10 blur-[150px]" />

      {/* Grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none" />

      {/* Header / Top Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/5 bg-slate-950/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 shadow-md">
              <Zap className="h-4.5 w-4.5 text-white" />
            </div>
            <span className="text-base font-bold tracking-tight text-white">MindMesh AI</span>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-xs font-semibold text-slate-400">
            <a href="#features" className="hover:text-white transition duration-200">Features</a>
            <a href="#workflow" className="hover:text-white transition duration-200">AI Workflow</a>
            <a href="#pricing" className="hover:text-white transition duration-200">Pricing</a>
            <a href="#about" className="hover:text-white transition duration-200">About</a>
          </nav>

          <div className="flex items-center gap-4">
            <Link 
              href="/dashboard" 
              className="px-4 py-2 bg-white/5 border border-white/10 hover:bg-white/10 text-xs font-semibold rounded-xl transition duration-200"
            >
              Console
            </Link>
            <Link 
              href="/dashboard" 
              className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-semibold text-white rounded-xl shadow-lg shadow-indigo-500/25 transition duration-200 flex items-center gap-1"
            >
              Get Started <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 pt-24 pb-20 text-center lg:pt-32 lg:pb-28">
        <div className="mx-auto max-w-4xl">
          
          {/* Tagline Badge */}
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-indigo-500/20 bg-indigo-500/5 px-4 py-1.5 text-[11px] font-bold text-indigo-400 tracking-wide mb-6">
            <Sparkles className="h-3.5 w-3.5 animate-pulse" /> EXPONENTIAL PRODUCTIVITY meets EMOTIONAL INTELLIGENCE
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-indigo-300 leading-tight">
            Work Smarter, Live Better with <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-violet-400">MindMesh AI</span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-sm md:text-base text-slate-400 leading-relaxed">
            The world's first emotion-aware AI productivity and mental wellness companion. Detect stress peaks, shield focus sessions, and auto-optimize schedules based on cognitive load. Built for next-generation students and high-impact teams.
          </p>

          {/* CTA Buttons */}
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link 
              href="/dashboard" 
              className="px-7 py-4 bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 text-sm font-bold text-white rounded-2xl shadow-xl shadow-indigo-500/30 hover:opacity-95 transform hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-1.5"
            >
              Access Dashboard <ArrowRight className="h-4 w-4" />
            </Link>
            <a 
              href="#features" 
              className="px-7 py-4 bg-slate-900 border border-white/10 hover:bg-slate-850 hover:border-white/20 text-sm font-bold text-slate-300 rounded-2xl transition-all duration-200"
            >
              Explore Tech Stack
            </a>
          </div>

        </div>

        {/* Breathtaking Dashboard Mockup Preview */}
        <div className="mx-auto mt-20 max-w-5xl rounded-3xl border border-white/10 bg-slate-950/80 p-3.5 shadow-2xl relative group">
          <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-indigo-500 to-violet-500 opacity-20 blur-xl group-hover:opacity-30 transition duration-1000" />
          <div className="relative rounded-[20px] overflow-hidden border border-white/5 bg-[#030712]">
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop" 
              alt="MindMesh AI holographic dashboard mockup preview"
              className="w-full object-cover h-[450px] opacity-75 object-center"
            />
            
            {/* Mock overlay panels */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent flex flex-col justify-end p-8 text-left">
              <div className="max-w-md bg-slate-900/90 border border-white/10 backdrop-blur-md p-6 rounded-2xl shadow-xl">
                <div className="flex items-center gap-2 mb-2">
                  <Smile className="h-4 w-4 text-indigo-400" />
                  <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">Active Insight Log</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5">"Preet, your stress patterns are spiking."</h4>
                <p className="text-xs text-slate-400 leading-normal">
                  "I noticed continuous typing sessions without hydration logs. AI has deferred 3 high-priority slides and scheduled a custom Pomodoro recovery track."
                </p>
                <Link href="/dashboard" className="mt-3.5 inline-flex items-center gap-1 text-[11px] font-bold text-indigo-400 hover:text-indigo-300">
                  Try Stress-Aware Scheduling <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* Main Features Grid */}
      <section id="features" className="py-20 border-t border-white/5 relative bg-slate-950/30">
        <div className="mx-auto max-w-7xl px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-2">Architectural Foundation</h2>
            <h3 className="text-3xl font-extrabold text-white sm:text-4xl">
              Equipped with Cognitive AI Features
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-xs sm:text-sm text-slate-400 leading-normal">
              MindMesh AI fuses deep-work monitoring, clinical fatigue indexes, interactive planners, and visual indicators to protect your cognitive peak.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <div 
                  key={i}
                  className="bg-slate-900/40 border border-white/5 hover:border-indigo-500/30 rounded-3xl p-6 transition-all duration-300 hover:-translate-y-1 relative overflow-hidden group shadow-lg"
                >
                  <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-indigo-500/5 blur-2xl group-hover:bg-indigo-500/10 transition-colors" />
                  
                  <div className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-tr ${f.gradient} text-white shadow-lg mb-5`}>
                    <Icon className="h-5.5 w-5.5" />
                  </div>

                  <h4 className="text-base font-bold text-white mb-2">{f.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">{f.desc}</p>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* Live AI Workflow Nodes Section */}
      <section id="workflow" className="py-20 border-t border-white/5 relative">
        <div className="mx-auto max-w-5xl px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-2">AI Execution Pipeline</h2>
            <h3 className="text-2xl font-bold text-white">How MindMesh Shield Works</h3>
          </div>

          {/* Graphical workflow chain */}
          <div className="grid gap-8 md:grid-cols-4 relative">
            
            <div className="bg-slate-900/50 border border-white/5 p-5 rounded-2xl text-center relative">
              <div className="mx-auto h-9 w-9 bg-indigo-500/20 text-indigo-400 rounded-full flex items-center justify-center font-bold text-xs mb-3.5 border border-indigo-500/30">1</div>
              <h5 className="text-xs font-bold text-white mb-1.5">Input Analysis</h5>
              <p className="text-[10px] text-slate-400">Heuristic NLP logs keyword stress metrics and task fatigue.</p>
            </div>

            <div className="bg-slate-900/50 border border-white/5 p-5 rounded-2xl text-center relative">
              <div className="mx-auto h-9 w-9 bg-violet-500/20 text-violet-400 rounded-full flex items-center justify-center font-bold text-xs mb-3.5 border border-violet-500/30">2</div>
              <h5 className="text-xs font-bold text-white mb-1.5">Burnout Modeling</h5>
              <p className="text-[10px] text-slate-400">Heuristics combine task ratios with sleep metrics to calculate index.</p>
            </div>

            <div className="bg-slate-900/50 border border-white/5 p-5 rounded-2xl text-center relative">
              <div className="mx-auto h-9 w-9 bg-rose-500/20 text-rose-400 rounded-full flex items-center justify-center font-bold text-xs mb-3.5 border border-rose-500/30">3</div>
              <h5 className="text-xs font-bold text-white mb-1.5">Adaptive Prompts</h5>
              <p className="text-[10px] text-slate-400">AI adjusts companion chat answers based on emotional state.</p>
            </div>

            <div className="bg-slate-900/50 border border-white/5 p-5 rounded-2xl text-center relative">
              <div className="mx-auto h-9 w-9 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center font-bold text-xs mb-3.5 border border-emerald-500/30">4</div>
              <h5 className="text-xs font-bold text-white mb-1.5">Smart Optimization</h5>
              <p className="text-[10px] text-slate-400">Tasks are dynamically rearranged and breathing breaks scheduled.</p>
            </div>

          </div>

        </div>
      </section>

      {/* Pricing Grid */}
      <section id="pricing" className="py-20 border-t border-white/5 relative bg-slate-950/20">
        <div className="mx-auto max-w-5xl px-6">
          
          <div className="text-center mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-500 mb-2">Pricing</h2>
            <h3 className="text-3xl font-extrabold text-white">Simple, Premium Plans</h3>
          </div>

          <div className="grid gap-8 md:grid-cols-2 max-w-2xl mx-auto">
            
            {/* Free Plan */}
            <div className="bg-slate-900/30 border border-white/5 rounded-3xl p-6 relative">
              <h4 className="text-sm font-bold text-slate-400 mb-1">Standard Node</h4>
              <p className="text-xs text-slate-500 mb-4">Core emotional calendar utility</p>
              <div className="text-3xl font-extrabold text-white mb-6">$0 <span className="text-xs font-medium text-slate-500">/ forever</span></div>
              
              <ul className="space-y-3 mb-8 text-xs text-slate-400">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-500" /> Manual Mood Logging</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-500" /> Basic Task Board</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-500" /> Standard 25m Focus Pomodoro</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-500" /> Local Sentiment fallbacks</li>
              </ul>

              <Link 
                href="/dashboard"
                className="block text-center py-3 w-full border border-white/10 hover:border-white/20 text-xs font-bold rounded-xl transition duration-200"
              >
                Launch Console
              </Link>
            </div>

            {/* Pro Plan */}
            <div className="bg-gradient-to-b from-indigo-950/50 to-slate-900/60 border-2 border-indigo-500 rounded-3xl p-6 relative shadow-lg shadow-indigo-500/5">
              <div className="absolute top-0 right-6 -translate-y-1/2 px-2.5 py-0.5 rounded-full bg-indigo-500 text-[9px] font-bold tracking-widest text-white uppercase shadow-sm">Popular</div>
              
              <h4 className="text-sm font-bold text-white mb-1">MindMesh Pro</h4>
              <p className="text-xs text-slate-400 mb-4">Complete cognitive feedback suite</p>
              <div className="text-3xl font-extrabold text-white mb-6">$9 <span className="text-xs font-medium text-indigo-400">/ month</span></div>
              
              <ul className="space-y-3 mb-8 text-xs text-slate-300">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Dynamic Google Gemini AI chatbot</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> AI Stress-Aware Auto-Scheduler</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Burnout Risk Prediction & Reports</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> AI Study Roadmap Generator</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-indigo-400" /> Holographic voice Aura companion</li>
              </ul>

              <Link 
                href="/dashboard"
                className="block text-center py-3 w-full bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-bold rounded-xl text-white shadow-lg transition duration-200"
              >
                Get MindMesh Pro
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-slate-950 text-slate-500 text-xs">
        <div className="mx-auto max-w-7xl px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Zap className="h-4 w-4 text-indigo-500" />
            <span className="font-bold text-slate-300">MindMesh AI</span>
          </div>
          <div>
            &copy; 2026 MindMesh AI Corp. All rights reserved. Hackathon prototype designed for Preet.
          </div>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-slate-300 transition"><Globe className="h-4.5 w-4.5" /></a>
            <a href="#" className="hover:text-slate-300 transition"><FileText className="h-4.5 w-4.5" /></a>
            <a href="#" className="hover:text-slate-300 transition"><Users className="h-4.5 w-4.5" /></a>
          </div>
        </div>
      </footer>

    </div>
  );
}
