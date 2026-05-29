"use client";

import React, { useState } from "react";
import { 
  Settings, 
  Sparkles, 
  Trash2, 
  Volume2, 
  Save, 
  Key, 
  AlertTriangle 
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SettingsPage() {
  const { settings, updateSettings, clearTasks, addNotification } = useApp();

  const [form, setForm] = useState({
    dailyGoalHours: settings.dailyGoalHours || 6,
    stressLimit: settings.stressLimit || 70,
    aiPersona: settings.aiPersona || "supportive",
    notificationsEnabled: settings.notificationsEnabled ?? true,
    apiKey: settings.apiKey || ""
  });

  const handleSave = (e) => {
    e.preventDefault();
    updateSettings({
      ...form,
      hasApiKey: !!form.apiKey.trim()
    });
    addNotification("success", "Parameters synced to LocalStorage.");
  };

  const handleClearData = () => {
    if (confirm("Are you sure you want to purge all tasks and log histories? This action is non-reversible.")) {
      localStorage.clear();
      addNotification("wellness", "All LocalStorage buffers successfully purged.");
      window.location.reload();
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 lg:space-y-8">
      
      {/* Header */}
      <div className="border-b border-slate-200 dark:border-slate-800 pb-3">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white">Workspace Parameters</h3>
        <p className="text-xs text-slate-500">Fine-tune the cognitive AI triggers and thresholds.</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        
        {/* Workload thresholds */}
        <div className="glass-card rounded-3xl p-6 space-y-5">
          <h4 className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-850 pb-2.5">
            <Settings className="h-4.5 w-4.5 text-indigo-500" /> Workload Constraints
          </h4>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider mb-2">Target Productivity Hours Per Day ({form.dailyGoalHours}h)</label>
              <input
                type="number"
                min="1"
                max="12"
                value={form.dailyGoalHours}
                onChange={(e) => setForm(prev => ({ ...prev, dailyGoalHours: parseInt(e.target.value) }))}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider mb-2">Stress Threshold Alarm Level ({form.stressLimit}%)</label>
              <input
                type="number"
                min="30"
                max="95"
                value={form.stressLimit}
                onChange={(e) => setForm(prev => ({ ...prev, stressLimit: parseInt(e.target.value) }))}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500"
              />
            </div>
          </div>
        </div>

        {/* AI & API configurations */}
        <div className="glass-card rounded-3xl p-6 space-y-5">
          <h4 className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-850 pb-2.5">
            <Sparkles className="h-4.5 w-4.5 text-violet-500" /> AI Persona Tuning
          </h4>

          <div className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider mb-2">Assistant Personality Style</label>
              <select
                value={form.aiPersona}
                onChange={(e) => setForm(prev => ({ ...prev, aiPersona: e.target.value }))}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs"
              >
                <option value="supportive">Supportive Mental Wellness Mentor</option>
                <option value="minimalist">Minimalist Efficiency Guide</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 dark:text-slate-450 uppercase tracking-wider mb-2 flex items-center gap-1">
                <Key className="h-3.5 w-3.5 text-slate-400" /> Secure Gemini API Key
              </label>
              <input
                type="password"
                placeholder="AI fallback is active. Enter key to enable Gemini features."
                value={form.apiKey}
                onChange={(e) => setForm(prev => ({ ...prev, apiKey: e.target.value }))}
                className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500"
              />
              <p className="text-[10px] text-slate-500 mt-1">
                Your API key is saved directly in client-side LocalStorage. It never traverses external servers.
              </p>
            </div>
          </div>
        </div>

        {/* Notifications and Audio controls */}
        <div className="glass-card rounded-3xl p-6 space-y-5">
          <h4 className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5 border-b border-slate-100 dark:border-slate-850 pb-2.5">
            <Volume2 className="h-4.5 w-4.5 text-emerald-500" /> System Alerts
          </h4>

          <div className="flex items-center justify-between p-3.5 bg-slate-50/50 dark:bg-slate-900/35 border border-slate-100 dark:border-slate-850 rounded-2xl">
            <div>
              <h5 className="text-xs font-bold text-slate-800 dark:text-white">Enable Wellness Reminders</h5>
              <p className="text-[10px] text-slate-500 mt-0.5">Alert me when typing fatigue or workload trends exceed thresholds.</p>
            </div>
            <input
              type="checkbox"
              checked={form.notificationsEnabled}
              onChange={(e) => setForm(prev => ({ ...prev, notificationsEnabled: e.target.checked }))}
              className="h-4.5 w-4.5 rounded border-slate-350 dark:border-slate-800 text-indigo-500 focus:ring-indigo-500"
            />
          </div>
        </div>

        {/* Action Button Triggers */}
        <div className="flex gap-4">
          <button
            type="submit"
            className="flex-1 py-3.5 bg-gradient-to-r from-indigo-500 to-violet-600 text-xs font-bold text-white rounded-2xl shadow-lg transition flex items-center justify-center gap-1.5 hover:opacity-95"
          >
            <Save className="h-4.5 w-4.5" /> Save Configuration Parameters
          </button>
          
          <button
            type="button"
            onClick={handleClearData}
            className="px-5 py-3.5 border border-rose-500/20 bg-rose-500/5 hover:bg-rose-500/10 text-rose-500 text-xs font-bold rounded-2xl transition flex items-center gap-1.5"
          >
            <Trash2 className="h-4.5 w-4.5" /> Purge Local Data
          </button>
        </div>

      </form>

    </div>
  );
}
