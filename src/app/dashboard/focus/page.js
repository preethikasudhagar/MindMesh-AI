"use client";

import React, { useState, useEffect } from "react";
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  Sparkles, 
  Timer, 
  Compass, 
  Coffee,
  CheckCircle2,
  Wind
} from "lucide-react";
import { useApp } from "@/context/AppContext";
import confetti from "canvas-confetti";

export default function FocusArenaPage() {
  const { addFocusSession, addNotification } = useApp();

  const [mode, setMode] = useState("work"); // work, break, breathe
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [totalDuration, setTotalDuration] = useState(25 * 60);

  // Ambient sound state (simulated player)
  const [activeSound, setActiveSound] = useState(null);
  const [volume, setVolume] = useState(50);

  const presets = {
    work: { label: "Deep Focus Work", duration: 25 * 60, icon: Timer, color: "stroke-indigo-500", text: "text-indigo-500", bg: "bg-indigo-500/10" },
    break: { label: "Recuperation Break", duration: 5 * 60, icon: Coffee, color: "stroke-emerald-500", text: "text-emerald-500", bg: "bg-emerald-500/10" },
    breathe: { label: "Mindfulness Breathing", duration: 3 * 60, icon: Wind, color: "stroke-violet-500", text: "text-violet-500", bg: "bg-violet-500/10" }
  };

  // Timer runner
  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      handleTimerComplete();
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  // Handle preset clicks
  const applyPreset = (presetKey) => {
    setIsRunning(false);
    setMode(presetKey);
    const duration = presets[presetKey].duration;
    setTimeLeft(duration);
    setTotalDuration(duration);
  };

  const handleTimerComplete = () => {
    setIsRunning(false);
    
    // Confetti effect!
    confetti({
      particleCount: 150,
      spread: 80,
      origin: { y: 0.6 }
    });

    const activePreset = presets[mode];
    addFocusSession({
      duration: Math.round(totalDuration / 60),
      label: activePreset.label,
      category: mode
    });

    addNotification("success", `Focus Session completed! You achieved ${Math.round(totalDuration / 60)} minutes of ${activePreset.label}.`);
    
    // Reset to work mode
    applyPreset("work");
  };

  // Timer format (mm:ss)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // SVG Radial stroke calculation
  const strokeDashoffset = totalDuration > 0 
    ? 628 - (628 * timeLeft) / totalDuration 
    : 0;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      
      {/* Left 2 Cols: Timer interface */}
      <div className="lg:col-span-2 glass-card rounded-3xl p-8 flex flex-col items-center justify-center border border-slate-200/80 dark:border-slate-800/60 bg-white/70 dark:bg-slate-950/70 text-center relative overflow-hidden">
        
        {/* Glow */}
        <div className="absolute top-0 right-0 h-40 w-40 bg-indigo-500/5 rounded-full blur-3xl" />

        {/* Dynamic header display */}
        <div className="mb-6">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${presets[mode].bg} ${presets[mode].text}`}>
            {React.createElement(presets[mode].icon, { className: "h-3.5 w-3.5 animate-pulse" })}
            {presets[mode].label}
          </span>
        </div>

        {/* Circular glowing Pomodoro Clock */}
        <div className="relative flex items-center justify-center my-6">
          <svg className="w-64 h-64 transform -rotate-90">
            {/* Background ring */}
            <circle
              cx="128"
              cy="128"
              r="100"
              className="stroke-slate-200 dark:stroke-slate-900"
              strokeWidth="8"
              fill="transparent"
            />
            {/* Foreground ticking ring */}
            <circle
              cx="128"
              cy="128"
              r="100"
              className={`${presets[mode].color} transition-all duration-1000`}
              strokeWidth="10"
              fill="transparent"
              strokeDasharray="628"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
            />
          </svg>
          
          <div className="absolute flex flex-col items-center justify-center">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-800 dark:text-white font-mono">
              {formatTime(timeLeft)}
            </h1>
            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">Remaining</p>
          </div>
        </div>

        {/* Control Button Actions */}
        <div className="flex gap-4 items-center justify-center mt-6">
          
          <button
            onClick={() => applyPreset(mode)}
            className="p-3 border border-slate-200/80 bg-white hover:border-slate-350 dark:border-slate-800 dark:bg-slate-900 text-slate-500 hover:text-slate-700 rounded-xl shadow-sm transition"
            title="Reset timer"
          >
            <RotateCcw className="h-4.5 w-4.5" />
          </button>

          <button
            onClick={() => setIsRunning(!isRunning)}
            className={`px-8 py-3.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 font-bold rounded-2xl text-white shadow-xl shadow-indigo-500/20 transform hover:-translate-y-0.5 transition duration-200 flex items-center gap-2`}
          >
            {isRunning ? (
              <>
                <Pause className="h-4.5 w-4.5 fill-white" /> Pause Block
              </>
            ) : (
              <>
                <Play className="h-4.5 w-4.5 fill-white" /> Start Block
              </>
            )}
          </button>

        </div>

        {/* Preset selectors */}
        <div className="mt-8 flex flex-wrap gap-2.5 justify-center">
          {Object.entries(presets).map(([key, data]) => {
            const Icon = data.icon;
            const isActive = mode === key;
            return (
              <button
                key={key}
                onClick={() => applyPreset(key)}
                className={`px-4.5 py-2.5 rounded-xl text-[11px] font-bold border flex items-center gap-1.5 transition ${
                  isActive 
                    ? "bg-indigo-500 border-indigo-500 text-white shadow-md shadow-indigo-500/10" 
                    : "border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900 text-slate-500 dark:text-slate-450"
                }`}
              >
                <Icon className="h-4 w-4" /> {data.label.split(" ")[0]} Mode
              </button>
            );
          })}
        </div>

      </div>

      {/* Right Col: Ambient Sound player */}
      <div className="space-y-6">
        
        {/* Audio Shield Cards */}
        <div className="glass-card rounded-3xl p-6 space-y-4.5 h-full">
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1">
              <Volume2 className="h-4.5 w-4.5 text-violet-500" /> Auditory Distraction Shield
            </h4>
            <p className="text-xs text-slate-500 mt-1">
              Play customized brain-stimulating relaxing loops.
            </p>
          </div>

          <div className="space-y-3">
            {[
              { id: "rain", title: "Soft Autumn Rain", desc: "Calms high cortisol anxiety states." },
              { id: "lofi", title: "Lofi Focus Cafe", desc: "Continuous relaxing beats." },
              { id: "birds", title: "Forest Morning Birds", desc: "Re-oxygenates sensory stress." },
              { id: "white", title: "Cosmic Deep Noise", desc: "Blocks keyboard click frequencies." }
            ].map((sound) => {
              const isPlaying = activeSound === sound.id;
              return (
                <button
                  key={sound.id}
                  onClick={() => {
                    setActiveSound(isPlaying ? null : sound.id);
                    addNotification("info", isPlaying ? "Ambient noise muted." : `Began ambient playback: ${sound.title}`);
                  }}
                  className={`w-full p-4 rounded-2xl border text-left flex justify-between items-center transition ${
                    isPlaying 
                      ? "bg-violet-500/10 border-violet-500 shadow-sm" 
                      : "border-slate-100 dark:border-slate-850 hover:bg-slate-50/50 dark:hover:bg-slate-900/30"
                  }`}
                >
                  <div>
                    <h5 className="text-xs font-bold text-slate-850 dark:text-slate-200">{sound.title}</h5>
                    <p className="text-[10px] text-slate-500 mt-0.5">{sound.desc}</p>
                  </div>
                  {isPlaying ? (
                    <div className="flex items-center gap-0.5 h-4.5">
                      {[...Array(3)].map((_, idx) => (
                        <div key={idx} className="w-0.5 bg-violet-500 rounded animate-wave h-4" style={{ animationDelay: `${idx * 0.1}s` }} />
                      ))}
                    </div>
                  ) : (
                    <Play className="h-4 w-4 text-slate-400" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Volume slider */}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-850">
            <div className="flex justify-between items-center mb-2">
              <label className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Ambient Volume ({volume}%)</label>
            </div>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(parseInt(e.target.value))}
              className="w-full h-1 bg-slate-200 dark:bg-slate-850 rounded-lg appearance-none cursor-pointer accent-violet-500"
            />
          </div>

        </div>

      </div>

    </div>
  );
}
