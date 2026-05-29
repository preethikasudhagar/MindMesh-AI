"use client";

import React, { useState } from "react";
import { 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Activity, 
  AlertTriangle, 
  Plus, 
  Smile, 
  BrainCircuit, 
  Calendar,
  Layers,
  ArrowRight
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function HomeDashboard() {
  const { 
    tasks, 
    addTask, 
    updateTask, 
    moodLogs, 
    addMoodLog, 
    habits, 
    toggleHabit, 
    focusSessions,
    currentMotivation,
    getBurnoutMetrics,
    optimizeScheduleAI
  } = useApp();

  const [showMoodLogger, setShowMoodLogger] = useState(false);
  const [moodForm, setMoodForm] = useState({ mood: "Focused", stressScore: 40, energy: 70, notes: "" });

  const todayStr = new Date().toISOString().split("T")[0];

  // Derive workload stats
  const completedTasks = tasks.filter(t => t.completed).length;
  const totalTasks = tasks.length;
  const taskCompletionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
  
  // Calculate total focus minutes
  const totalFocusMinutes = focusSessions.reduce((acc, s) => acc + s.duration, 0);
  const focusHours = (totalFocusMinutes / 60).toFixed(1);

  // Derive Burnout indexes
  const burnoutMetrics = getBurnoutMetrics();

  // Handle logging mood
  const submitMoodLog = (e) => {
    e.preventDefault();
    addMoodLog(moodForm);
    setShowMoodLogger(false);
    setMoodForm({ mood: "Focused", stressScore: 40, energy: 70, notes: "" });
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      
      {/* Top Banner: Dynamic Emotional Motivation Panel */}
      <div className="relative overflow-hidden rounded-3xl border border-indigo-500/10 bg-gradient-to-r from-indigo-500/5 via-violet-500/5 to-transparent p-6 shadow-sm">
        <div className="absolute top-0 right-0 h-40 w-40 bg-indigo-500/5 rounded-full blur-2xl" />
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-500/10 text-indigo-500 dark:bg-indigo-400/15 dark:text-indigo-400 shrink-0">
              <BrainCircuit className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-indigo-500 uppercase tracking-widest flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 animate-pulse" /> Active Daily Insight
              </h3>
              <p className="mt-1 text-sm font-semibold text-slate-800 dark:text-slate-100 italic leading-relaxed">
                "{currentMotivation}"
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowMoodLogger(true)}
            className="px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-bold text-white rounded-xl shadow-md shadow-indigo-500/20 transition duration-200 flex items-center gap-1.5 shrink-0"
          >
            <Smile className="h-4 w-4" /> Log Daily Mood
          </button>
        </div>
      </div>

      {/* Primary Analytics grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Burnout Risk Index Gauge */}
        <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Burnout Risk</span>
            <AlertTriangle className={`h-5 w-5 ${burnoutMetrics.riskScore > 70 ? "text-rose-500" : burnoutMetrics.riskScore > 45 ? "text-amber-500" : "text-emerald-500"}`} />
          </div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-slate-800 dark:text-white">{burnoutMetrics.riskScore}%</span>
            <span className={`text-[10px] font-semibold uppercase px-1.5 py-0.5 rounded-md ${
              burnoutMetrics.riskScore > 70 ? "bg-rose-500/10 text-rose-500" : burnoutMetrics.riskScore > 45 ? "bg-amber-500/10 text-amber-500" : "bg-emerald-500/10 text-emerald-500"
            }`}>
              {burnoutMetrics.riskScore > 70 ? "CRITICAL" : burnoutMetrics.riskScore > 45 ? "ELEVATED" : "OPTIMAL"}
            </span>
          </div>
          <p className="mt-2 text-[10px] text-slate-500 leading-normal">
            Calculated workload vs. emotional logs fatigue.
          </p>
        </div>

        {/* Task Completion percentage */}
        <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Task Health</span>
            <CheckCircle2 className="h-5 w-5 text-indigo-500" />
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-slate-800 dark:text-white">{taskCompletionRate}%</span>
            <span className="text-xs text-slate-500">({completedTasks}/{totalTasks} cleared)</span>
          </div>
          <div className="mt-3.5 h-1.5 w-full bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
            <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${taskCompletionRate}%` }} />
          </div>
        </div>

        {/* Focus Hours logged */}
        <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Deep Focus</span>
            <Clock className="h-5 w-5 text-violet-500" />
          </div>
          <div className="mt-4 flex items-baseline gap-1">
            <span className="text-3xl font-extrabold text-slate-800 dark:text-white">{focusHours}h</span>
            <span className="text-xs text-slate-500">logged in Arena</span>
          </div>
          <p className="mt-2.5 text-[10px] text-slate-500 leading-normal">
            Linked to target daily goal allocations.
          </p>
        </div>

        {/* Cognitive Resilience Health Score */}
        <div className="glass-card rounded-2xl p-5 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wide">Productivity Health</span>
            <Activity className="h-5 w-5 text-emerald-500" />
          </div>
          <div className="mt-4 flex items-baseline gap-1.5">
            <span className="text-3xl font-extrabold text-slate-800 dark:text-white">{burnoutMetrics.healthScore}%</span>
            <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-wider">RESILIENT</span>
          </div>
          <p className="mt-2.5 text-[10px] text-slate-500 leading-normal">
            Reflects overall mental-workload balance index.
          </p>
        </div>

      </div>

      {/* Main Content Layout Grid */}
      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* Left Col: Priority Tasks & Schedule Optimizer */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card rounded-3xl p-6">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4 mb-4">
              <div>
                <h4 className="text-sm font-bold text-slate-800 dark:text-white">Active Focus Pipelines</h4>
                <p className="text-xs text-slate-500">Your top-priority tasks mapped to today's deadline.</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={optimizeScheduleAI}
                  className="px-3 py-1.5 bg-indigo-500/10 text-indigo-600 hover:bg-indigo-500/20 dark:bg-indigo-400/10 dark:text-indigo-400 text-[10px] font-bold rounded-lg transition"
                  title="Let AI rearrange tasks based on stress thresholds"
                >
                  AI Optimize
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {tasks.filter(t => !t.completed).slice(0, 4).length === 0 ? (
                <div className="py-10 text-center text-xs text-slate-400 dark:text-slate-500">
                  Congratulations! All active pipeline items have been cleared.
                </div>
              ) : (
                tasks.filter(t => !t.completed).slice(0, 4).map((task) => (
                  <div 
                    key={task.id}
                    className="flex items-center justify-between p-4 rounded-2xl border border-slate-100 hover:border-slate-200 dark:border-slate-900 dark:hover:border-slate-850 bg-slate-50/20 hover:bg-slate-50/50 dark:bg-slate-900/10 dark:hover:bg-slate-900/30 transition-all duration-200"
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => updateTask(task.id, { completed: true, status: "completed" })}
                        className="h-4 w-4 rounded border-slate-300 dark:border-slate-800 text-indigo-600 focus:ring-indigo-500"
                      />
                      <div>
                        <h5 className="text-xs font-semibold text-slate-800 dark:text-slate-200">{task.title}</h5>
                        <div className="mt-1 flex items-center gap-2">
                          <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md ${
                            task.priority === "high" ? "bg-rose-500/10 text-rose-500" : task.priority === "medium" ? "bg-amber-500/10 text-amber-500" : "bg-slate-500/10 text-slate-500"
                          }`}>
                            {task.priority}
                          </span>
                          <span className="text-[9px] text-slate-500 dark:text-slate-400 font-semibold">{task.category}</span>
                          {task.deadline && (
                            <span className="text-[9px] text-slate-400 font-medium">Due {task.deadline}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-500 font-semibold">{task.duration}m</span>
                  </div>
                ))
              )}
            </div>

            <div className="mt-5 text-center">
              <a href="/dashboard/tasks" className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-500 hover:text-indigo-600 transition">
                Manage Full Task Board <ArrowRight className="h-4 w-4" />
              </a>
            </div>

          </div>
        </div>

        {/* Right Col: Active Habits Tracker & Wellness suggestions */}
        <div className="space-y-6">
          
          {/* Wellness Insights Drawer */}
          <div className="glass-card rounded-3xl p-6 bg-gradient-to-b from-indigo-500/5 to-transparent">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-1.5">
              <Sparkles className="h-4 w-4 text-indigo-500" /> Cognitive Recommendations
            </h4>
            <div className="space-y-3">
              {burnoutMetrics.wellnessSuggestions.map((s, idx) => (
                <div key={idx} className="p-3 bg-white/40 dark:bg-slate-900/20 border border-slate-100 dark:border-slate-850 rounded-2xl text-[11px] leading-relaxed text-slate-600 dark:text-slate-300 font-medium">
                  {s}
                </div>
              ))}
            </div>
          </div>

          {/* Daily Habits checklist */}
          <div className="glass-card rounded-3xl p-6">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-1.5">
              <Layers className="h-4 w-4 text-violet-500" /> Habits Tracker
            </h4>
            <div className="space-y-3">
              {habits.map((habit) => {
                const completedToday = habit.completedDays.includes(todayStr);
                return (
                  <button
                    key={habit.id}
                    onClick={() => toggleHabit(habit.id, todayStr)}
                    className="w-full flex items-center justify-between p-3.5 rounded-2xl border border-slate-100 hover:border-slate-200 dark:border-slate-900 dark:hover:border-slate-850 bg-slate-50/10 hover:bg-slate-50/30 text-left transition-colors duration-200"
                  >
                    <div>
                      <h5 className={`text-xs font-semibold ${completedToday ? "line-through text-slate-400 dark:text-slate-500" : "text-slate-800 dark:text-slate-200"}`}>
                        {habit.title}
                      </h5>
                      <p className="text-[9px] text-slate-400 font-semibold">Streak: {habit.streak} days</p>
                    </div>
                    <div className={`h-5 w-5 rounded-full border flex items-center justify-center shrink-0 ${
                      completedToday 
                        ? "bg-indigo-500 border-indigo-500 text-white shadow-sm" 
                        : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950"
                    }`}>
                      {completedToday && <CheckCircle2 className="h-4 w-4 text-white" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

        </div>

      </div>

      {/* Mood Logger Overlay Modal */}
      {showMoodLogger && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-2xl backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/95 text-slate-800 dark:text-white">
            
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-900 pb-3.5 mb-4">
              <h3 className="text-base font-bold flex items-center gap-1.5">
                <Smile className="h-5 w-5 text-indigo-500" /> Log Daily Emotional State
              </h3>
              <button 
                onClick={() => setShowMoodLogger(false)}
                className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
              >
                Close
              </button>
            </div>

            <form onSubmit={submitMoodLog} className="space-y-4">
              
              {/* Category */}
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Dominant Category</label>
                <div className="grid grid-cols-3 gap-2">
                  {["Focused", "Happy", "Tired", "Stressed", "Burnout Risk"].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMoodForm(prev => ({ ...prev, mood: m }))}
                      className={`py-2 px-1 text-[11px] font-bold rounded-xl border text-center transition ${
                        moodForm.mood === m 
                          ? "bg-indigo-500 border-indigo-500 text-white shadow-md shadow-indigo-500/10" 
                          : "border-slate-200 hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stress Slider */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Stress Index ({moodForm.stressScore}%)</label>
                  <span className="text-[10px] text-indigo-500 font-semibold">Slider</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={moodForm.stressScore}
                  onChange={(e) => setMoodForm(prev => ({ ...prev, stressScore: parseInt(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Energy Slider */}
              <div>
                <div className="flex justify-between items-center mb-1">
                  <label className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Energy Index ({moodForm.energy}%)</label>
                  <span className="text-[10px] text-indigo-500 font-semibold">Slider</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={moodForm.energy}
                  onChange={(e) => setMoodForm(prev => ({ ...prev, energy: parseInt(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Short Reflection Notes</label>
                <textarea
                  value={moodForm.notes}
                  onChange={(e) => setMoodForm(prev => ({ ...prev, notes: e.target.value }))}
                  placeholder="How is your workload today? How does your body feel?"
                  rows="3"
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-bold text-white rounded-xl shadow-lg transition duration-200"
              >
                Sync Emotional Log
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
