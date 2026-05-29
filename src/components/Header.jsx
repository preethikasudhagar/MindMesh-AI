"use client";

import React, { useState } from "react";
import { 
  Sun, 
  Moon, 
  Bell, 
  Mic, 
  MicOff, 
  BrainCircuit, 
  ChevronDown, 
  Check, 
  Trash2,
  Sparkles,
  Menu,
  X
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Header() {
  const { 
    theme, 
    toggleTheme, 
    moodLogs, 
    notifications, 
    markAllNotificationsRead, 
    clearNotifications,
    isVoiceActive,
    setIsVoiceActive
  } = useApp();

  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [showVoiceModal, setShowVoiceModal] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState("Aura is listening... try speaking.");
  const [voiceStep, setVoiceStep] = useState(0); // 0: listening, 1: response, 2: applied

  // Mobile sidebar states (handled in layouts locally)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Get current day stats
  const latestMoodObj = moodLogs.length > 0 ? moodLogs[0] : { mood: "Focused", stressScore: 35 };
  const stressColorMap = (score) => {
    if (score > 70) return "bg-rose-500 text-rose-100 ring-rose-500/20";
    if (score > 45) return "bg-amber-500 text-amber-100 ring-amber-500/20";
    return "bg-emerald-500 text-emerald-100 ring-emerald-500/20";
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  // Handle Simulated Voice AI responses
  const triggerVoiceAssistant = () => {
    if (isVoiceActive) {
      setIsVoiceActive(false);
      setShowVoiceModal(false);
      return;
    }

    setIsVoiceActive(true);
    setShowVoiceModal(true);
    setVoiceStep(0);
    setVoiceTranscript("Analyzing voice tone... 'I am feeling super tired and stressed with these slide decks.'");

    // Simulate emotion-aware response
    setTimeout(() => {
      setVoiceStep(1);
      setVoiceTranscript("Aura (Simulated Voice AI): 'Preet, I detect stress and exhaustion in your vocal frequencies. I strongly recommend rescheduling non-urgent meetings and loading a 10-minute focus break. Should I optimize your smart calendar now?'");
    }, 3000);
  };

  const applyVoiceOptimization = () => {
    setVoiceStep(2);
    setVoiceTranscript("Aura: 'Optimal recuperation schedule successfully compiled. Heavy slides deferred to tomorrow; wellness breaks synchronized. Breathe, Preet.'");
    
    // Close after delay
    setTimeout(() => {
      setShowVoiceModal(false);
      setIsVoiceActive(false);
    }, 4000);
  };

  return (
    <header className="sticky top-0 z-10 flex h-20 items-center justify-between border-b border-slate-200/80 bg-white/60 px-6 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-950/60 lg:px-8">
      
      {/* Search / Greetings */}
      <div className="flex items-center gap-4">
        {/* Mobile menu toggle placeholder */}
        <button 
          className="lg:hidden p-2 text-slate-600 dark:text-slate-300 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-900"
          onClick={() => addNotification("info", "Swipe in from left for sidebar.")}
        >
          <Menu className="h-6 w-6" />
        </button>
        <div>
          <h2 className="text-base font-semibold text-slate-800 dark:text-white flex items-center gap-2">
            Welcome back, Preet 
            <span className="hidden md:inline-flex items-center gap-1 bg-indigo-500/10 text-indigo-500 dark:bg-indigo-400/15 dark:text-indigo-400 px-2.5 py-0.5 rounded-full text-xs font-medium">
              <BrainCircuit className="h-3 w-3" /> Focus Priority
            </span>
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">Let's balance productivity and recovery today.</p>
        </div>
      </div>

      {/* Right Header Navigation Panel */}
      <div className="flex items-center gap-4">
        
        {/* Active Emotional Health Index Badge */}
        <div className="hidden sm:flex items-center gap-3.5 border-r border-slate-200 dark:border-slate-800 pr-4">
          <div className="text-right">
            <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Stress Index</p>
            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">
              {latestMoodObj.stressScore}% <span className="text-[10px] font-semibold text-slate-500">({latestMoodObj.mood})</span>
            </p>
          </div>
          <div className="h-3.5 w-24 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden relative shadow-inner">
            <div 
              className={`h-full rounded-full transition-all duration-500 ${
                latestMoodObj.stressScore > 70 ? "bg-rose-500" : latestMoodObj.stressScore > 45 ? "bg-amber-500" : "bg-indigo-500"
              }`}
              style={{ width: `${latestMoodObj.stressScore}%` }}
            />
          </div>
        </div>

        {/* Dynamic Simulated Voice AI Button */}
        <div className="relative">
          <button
            onClick={triggerVoiceAssistant}
            className={`flex h-10 w-10 items-center justify-center rounded-xl border shadow-sm transition-all duration-300 ${
              isVoiceActive 
                ? "bg-rose-500 border-rose-500 text-white animate-pulse-glow" 
                : "border-slate-200/80 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300"
            }`}
            title="Aura Emotion Voice AI"
          >
            {isVoiceActive ? <Mic className="h-5 w-5" /> : <MicOff className="h-5 w-5" />}
          </button>

          {/* Glowing node if listening */}
          {isVoiceActive && (
            <span className="absolute -top-1 -right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500"></span>
            </span>
          )}
        </div>

        {/* Dynamic Interactive Notifications Drawer */}
        <div className="relative">
          <button
            onClick={() => setShowNotifDropdown(!showNotifDropdown)}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white hover:border-slate-350 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-sm relative transition-colors duration-200"
          >
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white ring-4 ring-slate-50 dark:ring-slate-950">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown Drawer */}
          {showNotifDropdown && (
            <div className="absolute right-0 mt-2.5 w-80 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 z-50">
              <div className="mb-3.5 flex items-center justify-between border-b border-slate-100 pb-2.5 dark:border-slate-900">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">Notifications</h3>
                <div className="flex gap-2">
                  <button 
                    onClick={() => { markAllNotificationsRead(); setShowNotifDropdown(false); }}
                    className="text-[10px] text-indigo-500 hover:underline font-semibold"
                    title="Mark all read"
                  >
                    Read All
                  </button>
                  <button 
                    onClick={() => { clearNotifications(); setShowNotifDropdown(false); }}
                    className="text-[10px] text-rose-500 hover:underline font-semibold flex items-center gap-0.5"
                    title="Clear list"
                  >
                    <Trash2 className="h-2.5 w-2.5" /> Clear
                  </button>
                </div>
              </div>

              <div className="max-h-[300px] overflow-y-auto space-y-2.5 pr-1">
                {notifications.length === 0 ? (
                  <div className="py-8 text-center text-xs text-slate-400 dark:text-slate-500">
                    No notifications or wellness warnings.
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div 
                      key={n.id} 
                      className={`p-3 rounded-xl text-xs transition-all relative ${
                        n.read ? "bg-slate-50/50 dark:bg-slate-900/30 text-slate-500" : "bg-indigo-500/5 dark:bg-indigo-400/10 border-l-2 border-indigo-500 dark:border-indigo-400 text-slate-800 dark:text-slate-200"
                      }`}
                    >
                      <div className="flex justify-between items-start gap-1">
                        <span className="font-medium pr-2">{n.message}</span>
                        <span className="text-[9px] text-slate-400 shrink-0 font-semibold">{n.time}</span>
                      </div>
                      {!n.read && (
                        <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-indigo-500 dark:bg-indigo-400" />
                      )}
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Premium Sliding Theme Switcher */}
        <button
          onClick={toggleTheme}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200/80 bg-white hover:border-slate-350 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 shadow-sm transition-colors duration-200"
          title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {theme === "dark" ? <Sun className="h-5 w-5 text-amber-400 animate-spin-slow" /> : <Moon className="h-5 w-5 text-slate-600" />}
        </button>

      </div>

      {/* Voice Assistant Overlay Widget Modal */}
      {showVoiceModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-800 bg-slate-950 p-6 text-white shadow-2xl text-center glow-border relative overflow-hidden">
            
            <button 
              onClick={() => { setShowVoiceModal(false); setIsVoiceActive(false); }}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Aura holographic animation */}
            <div className="my-8 flex justify-center items-center gap-1.5 h-14">
              {[...Array(9)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-1 rounded-full bg-gradient-to-t from-indigo-400 via-violet-500 to-rose-400 ${
                    isVoiceActive ? "animate-wave" : ""
                  }`}
                  style={{ 
                    height: `${15 + Math.sin(i) * 35}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: `${0.8 + (i % 3) * 0.2}s`
                  }}
                />
              ))}
            </div>

            <div className="flex justify-center items-center gap-1.5 text-violet-400 text-xs font-bold uppercase tracking-wider mb-2">
              <Sparkles className="h-3.5 w-3.5" /> Aura Emotion Voice AI
            </div>

            <h3 className="text-sm font-semibold mb-6 px-4 leading-relaxed text-slate-300">
              {voiceTranscript}
            </h3>

            {/* Simulated Action Steps */}
            {voiceStep === 0 && (
              <div className="text-xs text-slate-500 animate-pulse">
                Analyzing distress markers and vocal fatigue...
              </div>
            )}

            {voiceStep === 1 && (
              <div className="flex flex-col gap-2.5">
                <button
                  onClick={applyVoiceOptimization}
                  className="w-full py-3 bg-gradient-to-r from-indigo-500 to-violet-600 rounded-xl text-xs font-bold text-white shadow-lg hover:from-indigo-600 hover:to-violet-700 transition duration-200"
                >
                  Confirm & Reschedule Today's Load
                </button>
                <button
                  onClick={() => { setShowVoiceModal(false); setIsVoiceActive(false); }}
                  className="w-full py-3 bg-slate-900 rounded-xl text-xs font-medium text-slate-400 hover:bg-slate-850 hover:text-white transition duration-200"
                >
                  Dismiss Recommendation
                </button>
              </div>
            )}

            {voiceStep === 2 && (
              <div className="flex justify-center items-center gap-2 py-2 text-emerald-400 font-bold text-xs">
                <Check className="h-4 w-4 bg-emerald-500/20 rounded-full p-0.5" /> Optimal calendar synced to LocalStorage!
              </div>
            )}

          </div>
        </div>
      )}

    </header>
  );
}
