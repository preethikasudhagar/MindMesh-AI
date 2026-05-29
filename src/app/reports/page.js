"use client";

import React, { useState } from "react";
import { 
  Activity, 
  AlertTriangle, 
  Sparkles, 
  Check, 
  FileText, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Loader2
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function BurnoutReportsPage() {
  const { getBurnoutMetrics, tasks } = useApp();

  const [isCompilingReport, setIsCompilingReport] = useState(false);
  const [compiledReport, setCompiledReport] = useState(null);

  const metrics = getBurnoutMetrics();

  const handleCompileAIReport = () => {
    setIsCompilingReport(true);
    setCompiledReport(null);

    // Simulate AI model synthesis
    setTimeout(() => {
      setIsCompilingReport(false);
      setCompiledReport({
        score: metrics.riskScore,
        status: metrics.riskScore > 70 ? "Critical Workload Alarm" : metrics.riskScore > 45 ? "Elevated Fatigue" : "Healthy Pace",
        summary: `MindMesh AI has successfully audited Preet's productivity pipeline. The current Burnout Index stands at **${metrics.riskScore}%**, which indicates an **${metrics.riskScore > 70 ? "extremely urgent warning" : metrics.riskScore > 45 ? "elevated stress warning" : "excellent workspace alignment"}**.`,
        diagnostics: [
          `Active pipeline task backlog ratio is: ${metrics.loadFactor} items pending.`,
          `Average daily emotional logs indicate a stress index of ${metrics.stressFactor}%.`,
          `Daily Pomodoro focus integration is running at ${metrics.focusHours} hours.`
        ],
        recs: [
          "Defer slides & refactoring items by 48 hours to clear cognitive bandwidth.",
          "Restrict focus mode blocks to a maximum of 3 sessions daily.",
          "Schedule a mandatory 15-minute stretching walk after lunch blocks."
        ]
      });
    }, 2500);
  };

  return (
    <div className="space-y-6 lg:space-y-8">
      
      {/* Visual Header */}
      <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
        <div>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-800 dark:text-white">Predictive Burnout Modeling</h3>
          <p className="text-xs text-slate-500">Heuristic forecasting of emotional fatigue & task backlog overload.</p>
        </div>
      </div>

      {/* Grid status overview */}
      <div className="grid gap-6 md:grid-cols-3">
        
        {/* Main Burnout index score */}
        <div className="glass-card rounded-3xl p-6 relative overflow-hidden bg-slate-900 border border-slate-800 text-white text-center flex flex-col justify-center">
          <div className="absolute top-0 right-0 h-28 w-28 bg-indigo-500/5 rounded-full blur-2xl" />
          <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center justify-center gap-1">
            <AlertTriangle className="h-3.5 w-3.5 text-rose-500" /> Active Risk Gauge
          </h4>
          <h1 className={`text-5xl font-extrabold tracking-tight my-4 ${
            metrics.riskScore > 70 ? "text-rose-500" : metrics.riskScore > 45 ? "text-amber-500" : "text-indigo-400"
          }`}>
            {metrics.riskScore}%
          </h1>
          <p className="text-[10px] text-slate-400 leading-normal px-4">
            A combined assessment of overdue high-priority items, focus times, and stress scores.
          </p>
        </div>

        {/* Task Overload metrics */}
        <div className="glass-card rounded-3xl p-6 space-y-4">
          <h4 className="text-xs font-bold text-slate-550 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <Activity className="h-4.5 w-4.5 text-indigo-500" /> Workload Diagnostics
          </h4>
          
          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-850">
              <span className="text-slate-500">Backlog Pipeline</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{metrics.loadFactor} tasks</span>
            </div>
            <div className="flex justify-between items-center py-2 border-b border-slate-100 dark:border-slate-850">
              <span className="text-slate-500">Average Daily Stress</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{metrics.stressFactor}%</span>
            </div>
            <div className="flex justify-between items-center py-2">
              <span className="text-slate-500">Pomodoro focus time</span>
              <span className="font-bold text-slate-800 dark:text-slate-200">{metrics.focusHours}h total</span>
            </div>
          </div>
        </div>

        {/* Checkoff list triggers */}
        <div className="glass-card rounded-3xl p-6 bg-gradient-to-b from-indigo-500/5 to-transparent flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5 mb-3.5">
              <Sparkles className="h-4 w-4 text-indigo-500" /> AI Wellness Checklist
            </h4>
            <div className="space-y-2.5">
              {metrics.wellnessSuggestions.slice(0, 3).map((s, idx) => (
                <div key={idx} className="flex gap-2 items-start text-[11px] leading-normal text-slate-600 dark:text-slate-350">
                  <Check className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" /> <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* AI report generator drawer */}
      <div className="glass-card rounded-3xl p-6">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-850 pb-4.5 mb-6">
          <div>
            <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
              <FileText className="h-4.5 w-4.5 text-indigo-500" /> MindMesh Workload Audit
            </h4>
            <p className="text-xs text-slate-500 mt-1">Compile a complete, high-fidelity productivity and wellness diagnostic analysis.</p>
          </div>
          
          <button
            onClick={handleCompileAIReport}
            disabled={isCompilingReport}
            className="px-4.5 py-2.5 bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 text-xs font-bold text-white rounded-xl shadow-md transition disabled:opacity-50 flex items-center gap-1.5 shrink-0"
          >
            {isCompilingReport ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Synthesizing data...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" /> Compile AI Audit Report
              </>
            )}
          </button>
        </div>

        {/* Report outputs */}
        {isCompilingReport && (
          <div className="py-20 text-center text-xs text-slate-400 space-y-3">
            <Loader2 className="h-7 w-7 text-indigo-500 animate-spin mx-auto" />
            <p className="font-semibold uppercase tracking-wider text-[10px]">Analyzing active focus history & heart rate indices...</p>
          </div>
        )}

        {!isCompilingReport && !compiledReport && (
          <div className="py-16 text-center text-xs text-slate-400 dark:text-slate-500 space-y-2.5">
            <ShieldCheck className="h-8 w-8 text-indigo-400/35 mx-auto" />
            <p>Click button above to synthesize emotional trend lines and compile your personalized report.</p>
          </div>
        )}

        {!isCompilingReport && compiledReport && (
          <div className="space-y-6 animate-fade-in p-2">
            
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs font-bold text-slate-500 uppercase">Status:</span>
              <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${
                compiledReport.score > 70 ? "bg-rose-500/10 text-rose-500" : compiledReport.score > 45 ? "bg-amber-500/10 text-amber-500" : "bg-emerald-500/10 text-emerald-500"
              }`}>
                {compiledReport.status}
              </span>
            </div>

            <div className="p-4 bg-slate-50/50 dark:bg-slate-900/35 border border-slate-100 dark:border-slate-850 rounded-2xl">
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-350" dangerouslySetInnerHTML={{ __html: compiledReport.summary }} />
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              
              <div>
                <h5 className="text-xs font-bold text-slate-800 dark:text-white mb-3">Diagnostic Signals</h5>
                <ul className="space-y-2">
                  {compiledReport.diagnostics.map((d, idx) => (
                    <li key={idx} className="flex gap-2 items-start text-xs text-slate-500 dark:text-slate-400">
                      <Zap className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" /> <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h5 className="text-xs font-bold text-slate-800 dark:text-white mb-3">Corrective Roadmap Actions</h5>
                <ul className="space-y-2">
                  {compiledReport.recs.map((r, idx) => (
                    <li key={idx} className="flex gap-2 items-start text-xs text-slate-500 dark:text-slate-400">
                      <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" /> <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

            </div>

          </div>
        )}

      </div>

    </div>
  );
}
