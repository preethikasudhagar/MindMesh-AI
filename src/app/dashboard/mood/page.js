"use client";

import React, { useState } from "react";
import { 
  Smile, 
  Activity, 
  Heart, 
  TrendingUp, 
  Sparkles, 
  Plus,
  Compass,
  ArrowRight
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function MoodAnalyticsPage() {
  const { moodLogs, addMoodLog } = useApp();
  const [showLogForm, setShowLogForm] = useState(false);

  // Form State
  const [form, setForm] = useState({ mood: "Focused", stressScore: 35, energy: 75, notes: "" });

  const submitLog = (e) => {
    e.preventDefault();
    addMoodLog(form);
    setShowLogForm(false);
    setForm({ mood: "Focused", stressScore: 35, energy: 75, notes: "" });
  };

  // Calculations
  const averageStress = moodLogs.length > 0 
    ? Math.round(moodLogs.reduce((acc, l) => acc + l.stressScore, 0) / moodLogs.length) 
    : 35;
    
  const averageEnergy = moodLogs.length > 0 
    ? Math.round(moodLogs.reduce((acc, l) => acc + l.energy, 0) / moodLogs.length) 
    : 70;

  // Determine dominant mood
  const moodCounts = {};
  moodLogs.forEach(l => {
    moodCounts[l.mood] = (moodCounts[l.mood] || 0) + 1;
  });
  let dominantMood = "Focused";
  let maxCount = 0;
  Object.entries(moodCounts).forEach(([m, count]) => {
    if (count > maxCount) {
      maxCount = count;
      dominantMood = m;
    }
  });

  // Self-care tips based on dominant mood
  const selfCareTips = {
    Focused: [
      { title: "Flow shielding", desc: "Block out distractions. You are in optimal cognitive alignment. Use 45m Pomodoros." },
      { title: "Stay hydrated", desc: "Keep drinking water. Hydration is key to staying sharp." }
    ],
    Happy: [
      { title: "Celebrate breakthroughs", desc: "Share accomplishments with colleagues. High energy states are ideal for creative sessions." },
      { title: "Reflective journaling", desc: "Jot down why you feel good to reinforce positive emotional nodes." }
    ],
    Stressed: [
      { title: "Diaphragmatic Breathing", desc: "Inhale 4s, hold 4s, exhale 4s. Instantly signals safety to your nervous system." },
      { title: "Micro-tasking focus", desc: "De-prioritize everything and complete only one single 10-minute task." }
    ],
    Tired: [
      { title: "Mandatory tech-break", desc: "Step away from standard blue screens for 15 minutes." },
      { title: "Physical stretching", desc: "Stretch shoulders and neck to re-oxygenate bloodflow." }
    ],
    "Burnout Risk": [
      { title: "Decline commitments", desc: "Push non-essential deadlines. Health is absolute priority." },
      { title: "Nature immersion", desc: "A brief walk outside without phone triggers rapid cognitive restoration." }
    ]
  };

  const activeTips = selfCareTips[dominantMood] || selfCareTips["Focused"];

  // Custom SVG Chart parameters (plots latest 5 logs)
  const chartLogs = [...moodLogs].reverse().slice(-5);
  const chartPoints = chartLogs.map((l, i) => {
    const x = 50 + i * 100;
    const y = 180 - (l.stressScore * 1.4); // scale stress to fit SVG
    return { x, y, label: l.mood, score: l.stressScore };
  });

  const svgPolylinePoints = chartPoints.map(p => `${p.x},${p.y}`).join(" ");

  return (
    <div className="space-y-6 lg:space-y-8">
      
      {/* Top Header stats */}
      <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white">Emotional Health Analytics</h3>
          <p className="text-xs text-slate-500">Track stress cycles, cognitive fatigue, and recovery patterns.</p>
        </div>
        <button
          onClick={() => setShowLogForm(true)}
          className="px-4.5 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 text-xs font-bold text-white rounded-xl shadow-md transition duration-200 flex items-center gap-1.5"
        >
          <Plus className="h-4.5 w-4.5" /> Log Mood State
        </button>
      </div>

      {/* Stats Summary Panel */}
      <div className="grid gap-4 sm:grid-cols-3">
        
        <div className="glass-card rounded-2xl p-5 text-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Dominant Mood State</p>
          <h4 className="mt-2 text-2xl font-extrabold text-indigo-500">{dominantMood}</h4>
          <p className="text-[9px] text-slate-400 mt-1">Based on weekly tracked metrics.</p>
        </div>

        <div className="glass-card rounded-2xl p-5 text-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Average Stress Index</p>
          <h4 className="mt-2 text-2xl font-extrabold text-rose-500">{averageStress}%</h4>
          <p className="text-[9px] text-slate-400 mt-1">Target range: &lt; 50%</p>
        </div>

        <div className="glass-card rounded-2xl p-5 text-center">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Average Energy Index</p>
          <h4 className="mt-2 text-2xl font-extrabold text-emerald-500">{averageEnergy}%</h4>
          <p className="text-[9px] text-slate-400 mt-1">Ideal recovery target: &gt; 65%</p>
        </div>

      </div>

      {/* Custom Area Area SVG Graph */}
      <div className="glass-card rounded-3xl p-6">
        <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-4.5 flex items-center gap-1.5">
          <TrendingUp className="h-4.5 w-4.5 text-indigo-500" /> Stress Index Timeline Trend
        </h4>

        {moodLogs.length < 2 ? (
          <div className="py-20 text-center text-xs text-slate-400 dark:text-slate-500">
            Log at least 2 emotional states to construct trend graphics.
          </div>
        ) : (
          <div className="relative w-full overflow-x-auto pr-1">
            <svg viewBox="0 0 500 200" className="w-full h-52 min-w-[450px]">
              
              {/* Grids */}
              <line x1="50" y1="180" x2="450" y2="180" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="50" y1="110" x2="450" y2="110" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="50" y1="40" x2="450" y2="40" stroke="var(--border)" strokeWidth="1" strokeDasharray="4 4" />
              
              {/* Labels y */}
              <text x="15" y="45" fill="var(--muted)" fontSize="9" fontWeight="bold">HIGH</text>
              <text x="15" y="115" fill="var(--muted)" fontSize="9" fontWeight="bold">MED</text>
              <text x="15" y="185" fill="var(--muted)" fontSize="9" fontWeight="bold">LOW</text>

              {/* Area fill */}
              {chartPoints.length > 1 && (
                <path
                  d={`M ${chartPoints[0].x} 180 L ${svgPolylinePoints} L ${chartPoints[chartPoints.length - 1].x} 180 Z`}
                  fill="url(#grad)"
                  opacity="0.15"
                />
              )}

              {/* Glowing trend line */}
              <polyline
                fill="none"
                stroke="var(--primary)"
                strokeWidth="3.5"
                points={svgPolylinePoints}
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Dots and Tooltips */}
              {chartPoints.map((p, idx) => (
                <g key={idx} className="cursor-pointer group">
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="5"
                    fill="var(--background)"
                    stroke="var(--primary)"
                    strokeWidth="3"
                  />
                  <circle
                    cx={p.x}
                    cy={p.y}
                    r="8"
                    fill="var(--primary)"
                    opacity="0"
                    className="hover:opacity-20 transition"
                  />
                  <text x={p.x - 18} y={p.y - 12} fill="var(--primary)" fontSize="9" fontWeight="bold">
                    {p.score}%
                  </text>
                  <text x={p.x - 18} y="195" fill="var(--muted)" fontSize="9" fontWeight="bold">
                    {p.label}
                  </text>
                </g>
              ))}

              <defs>
                <linearGradient id="grad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="var(--primary)" />
                  <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
                </linearGradient>
              </defs>
            </svg>
          </div>
        )}
      </div>

      {/* Self-care Cards & History logs */}
      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* Left: Wellness self-care recommendations */}
        <div className="glass-card rounded-3xl p-6 bg-gradient-to-b from-indigo-500/5 to-transparent h-fit space-y-4">
          <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Compass className="h-4.5 w-4.5 text-indigo-500 animate-spin-slow" /> Active Wellness Guide
          </h4>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            Recommendations compiled on dominant state ({dominantMood}):
          </p>

          <div className="space-y-3">
            {activeTips.map((tip, idx) => (
              <div key={idx} className="p-4 bg-white/60 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-850 rounded-2xl">
                <h5 className="text-xs font-bold text-indigo-500 flex items-center gap-1">
                  <Heart className="h-3.5 w-3.5 fill-rose-500/10 text-rose-500 shrink-0" /> {tip.title}
                </h5>
                <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: History logs list */}
        <div className="lg:col-span-2 glass-card rounded-3xl p-6">
          <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-4.5 border-b border-slate-100 dark:border-slate-850 pb-3">
            Emotional Reflection Logs
          </h4>
          
          <div className="space-y-4 max-h-[350px] overflow-y-auto pr-1">
            {moodLogs.map((l) => (
              <div key={l.id} className="p-4 bg-slate-50/50 dark:bg-slate-900/25 border border-slate-100 dark:border-slate-850 rounded-2xl">
                <div className="flex justify-between items-start">
                  <div>
                    <span className={`text-[9px] font-bold uppercase px-2 py-0.5 rounded-md ${
                      l.mood === "Stressed" ? "bg-rose-500/10 text-rose-500" : l.mood === "Happy" ? "bg-emerald-500/10 text-emerald-500" : "bg-indigo-500/10 text-indigo-500"
                    }`}>
                      {l.mood}
                    </span>
                    <h5 className="text-[11px] text-slate-700 dark:text-slate-200 mt-2 font-medium">
                      "{l.notes || "No reflection logs provided."}"
                    </h5>
                  </div>
                  <div className="text-right">
                    <p className="text-[9px] text-slate-400 font-semibold">{new Date(l.timestamp).toLocaleDateString()}</p>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold mt-1">
                      Stress: {l.stressScore}% | Energy: {l.energy}%
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Mood Logger Modal overlay */}
      {showLogForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950/95 text-slate-800 dark:text-white">
            
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-900 pb-3.5 mb-4">
              <h3 className="text-base font-bold flex items-center gap-1.5">
                <Smile className="h-5 w-5 text-indigo-500" /> Log Daily Emotional State
              </h3>
              <button 
                onClick={() => setShowLogForm(false)}
                className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
              >
                Close
              </button>
            </div>

            <form onSubmit={submitLog} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Focused", "Happy", "Tired", "Stressed", "Burnout Risk"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setForm(prev => ({ ...prev, mood: m }))}
                      className={`py-2 px-1 text-[11px] font-bold rounded-xl border text-center transition ${
                        form.mood === m 
                          ? "bg-indigo-500 border-indigo-500 text-white shadow-md" 
                          : "border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-900"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Stress Index ({form.stressScore}%)</label>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.stressScore}
                  onChange={(e) => setForm(prev => ({ ...prev, stressScore: parseInt(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Energy Index ({form.energy}%)</label>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.energy}
                  onChange={(e) => setForm(prev => ({ ...prev, energy: parseInt(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Short Reflection Notes</label>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="How is your workload today? How does your body feel?"
                  rows="3"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-bold text-white rounded-xl shadow-lg transition"
              >
                Log state
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
