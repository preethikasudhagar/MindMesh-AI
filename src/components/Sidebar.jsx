"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  MessageSquareText, 
  CheckSquare, 
  Smile, 
  Timer, 
  Activity, 
  Settings, 
  Sparkles,
  Zap
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function Sidebar() {
  const pathname = usePathname();
  const { theme } = useApp();

  const menuItems = [
    { name: "Overview", icon: LayoutDashboard, path: "/dashboard" },
    { name: "MindMesh AI", icon: MessageSquareText, path: "/dashboard/chat", glow: true },
    { name: "Smart Tasks", icon: CheckSquare, path: "/dashboard/tasks" },
    { name: "Mood Logs", icon: Smile, path: "/dashboard/mood" },
    { name: "Focus Arena", icon: Timer, path: "/dashboard/focus" },
    { name: "Wellness Reports", icon: Activity, path: "/dashboard/reports" },
    { name: "Parameters", icon: Settings, path: "/dashboard/settings" }
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-20 hidden w-64 border-r border-slate-200/80 bg-white/70 backdrop-blur-md dark:border-slate-800/60 dark:bg-slate-950/70 lg:block">
      <div className="flex h-full flex-col justify-between p-6">
        
        {/* Brand Logo */}
        <div>
          <div className="flex items-center gap-3 px-2 py-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 shadow-lg shadow-indigo-500/30">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-slate-800 dark:text-white flex items-center gap-1.5">
                MindMesh <span className="text-[10px] font-semibold bg-indigo-500/10 text-indigo-500 dark:bg-indigo-400/15 dark:text-indigo-400 px-1.5 py-0.5 rounded-md">AI</span>
              </h1>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">Emotion-Aware Companion</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="mt-8 space-y-1.5">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = pathname === item.path || (item.path !== "/dashboard" && pathname.startsWith(item.path));
              
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  className={`group relative flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive
                      ? "text-indigo-600 dark:text-indigo-400 bg-indigo-500/10 dark:bg-indigo-500/15 shadow-sm shadow-indigo-500/5"
                      : "text-slate-600 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-300 hover:bg-slate-100/50 dark:hover:bg-slate-900/40"
                  }`}
                >
                  <Icon className={`h-5 w-5 transition-transform duration-300 group-hover:scale-110 ${
                    isActive ? "text-indigo-500 dark:text-indigo-400" : "text-slate-500 group-hover:text-indigo-500 dark:text-slate-400 dark:group-hover:text-indigo-400"
                  }`} />
                  
                  <span className="flex-1">{item.name}</span>
                  
                  {item.glow && (
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
                    </span>
                  )}

                  {/* Sleek Active Node indicator */}
                  {isActive && (
                    <div className="absolute left-0 top-3 bottom-3 w-1.5 rounded-r bg-indigo-500 dark:bg-indigo-400" />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User Mini Profile Panel */}
        <div className="border-t border-slate-200/60 pt-4 dark:border-slate-800/50">
          <div className="flex items-center gap-3.5 px-2">
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150"
                alt="Preet Avatar"
                className="h-10 w-10 rounded-full border border-slate-200 dark:border-slate-800 object-cover shadow-sm"
              />
              <div className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-slate-950" />
            </div>
            <div className="flex-1 min-w-0">
              <h2 className="text-sm font-semibold text-slate-800 dark:text-slate-100 truncate">Preet</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400 truncate">preet@mindmesh.ai</p>
            </div>
            
            <div className="flex items-center gap-1.5 bg-violet-500/10 dark:bg-violet-400/10 px-2 py-0.5 rounded-md">
              <Sparkles className="h-3 w-3 text-violet-500 dark:text-violet-400" />
              <span className="text-[9px] font-bold text-violet-600 dark:text-violet-400 uppercase">PRO</span>
            </div>
          </div>
        </div>

      </div>
    </aside>
  );
}
