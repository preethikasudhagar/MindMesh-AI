"use client";

import React, { useState } from "react";
import { 
  Plus, 
  Trash2, 
  Check, 
  Sparkles, 
  Calendar,
  Clock,
  Layers,
  ArrowRight,
  BookOpen
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function SmartTasksPage() {
  const { 
    tasks, 
    addTask, 
    updateTask, 
    deleteTask, 
    optimizeScheduleAI, 
    aiStudyPlan, 
    generateStudyPlan,
    addNotification
  } = useApp();

  const [activeTab, setActiveTab] = useState("kanban"); // kanban, planner
  const [showCreator, setShowCreator] = useState(false);

  // Task Form State
  const [taskForm, setTaskForm] = useState({
    title: "",
    category: "work", // work, study, wellness, life
    priority: "medium", // high, medium, low
    deadline: new Date().toISOString().split("T")[0],
    duration: 60
  });

  // Planner Form State
  const [plannerForm, setPlannerForm] = useState({
    topic: "",
    hours: 2,
    days: 4
  });

  const handleCreateTask = (e) => {
    e.preventDefault();
    if (!taskForm.title.trim()) return;
    addTask(taskForm);
    setShowCreator(false);
    setTaskForm({
      title: "",
      category: "work",
      priority: "medium",
      deadline: new Date().toISOString().split("T")[0],
      duration: 60
    });
  };

  const handleCreateStudyPlan = (e) => {
    e.preventDefault();
    if (!plannerForm.topic.trim()) return;
    const plan = generateStudyPlan(plannerForm.topic, plannerForm.hours, plannerForm.days);
    
    // Automatically inject plan tasks into task pipeline
    plan.phases.forEach((p) => {
      addTask({
        title: `Study roadmap: ${p.topic}`,
        category: "study",
        priority: "medium",
        deadline: new Date(Date.now() + p.day * 24 * 60 * 60 * 1000).toISOString().split("T")[0],
        duration: p.focusTime
      });
    });
    addNotification("success", `Study plan tasks loaded into Kanban!`);
    setPlannerForm({ topic: "", hours: 2, days: 4 });
  };

  // Group tasks for Kanban
  const todoTasks = tasks.filter(t => t.status === "todo");
  const progressTasks = tasks.filter(t => t.status === "in-progress");
  const completedTasks = tasks.filter(t => t.status === "completed");

  return (
    <div className="space-y-6 lg:space-y-8">
      
      {/* Visual Tab controller */}
      <div className="flex justify-between items-center border-b border-slate-200 dark:border-slate-800 pb-3">
        <div className="flex gap-4">
          <button
            onClick={() => setActiveTab("kanban")}
            className={`pb-3 text-sm font-bold uppercase tracking-wider relative transition-colors ${
              activeTab === "kanban" ? "text-indigo-500" : "text-slate-500 hover:text-slate-850"
            }`}
          >
            Smart Kanban Board
            {activeTab === "kanban" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded" />
            )}
          </button>
          <button
            onClick={() => setActiveTab("planner")}
            className={`pb-3 text-sm font-bold uppercase tracking-wider relative transition-colors flex items-center gap-1.5 ${
              activeTab === "planner" ? "text-indigo-500" : "text-slate-500 hover:text-slate-850"
            }`}
          >
            <Sparkles className="h-4 w-4 text-indigo-500" /> AI Study Planner
            {activeTab === "planner" && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-500 rounded" />
            )}
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={optimizeScheduleAI}
            className="px-3.5 py-2 bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/10 dark:text-indigo-400 text-xs font-bold rounded-xl hover:bg-indigo-500/25 transition"
          >
            AI Optimize Schedule
          </button>
          <button
            onClick={() => setShowCreator(true)}
            className="px-3.5 py-2 bg-gradient-to-r from-indigo-500 to-violet-600 text-xs font-bold text-white rounded-xl flex items-center gap-1.5 shadow-md shadow-indigo-500/15"
          >
            <Plus className="h-4 w-4" /> Create Task
          </button>
        </div>
      </div>

      {/* Kanban Board View */}
      {activeTab === "kanban" && (
        <div className="grid gap-6 md:grid-cols-3">
          
          {/* Column 1: TODO */}
          <div className="space-y-4">
            <div className="flex justify-between items-center px-2">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-slate-400" /> To Do ({todoTasks.length})
              </h4>
            </div>

            <div className="space-y-3.5 min-h-[400px] rounded-3xl bg-slate-500/5 p-4 border border-slate-100 dark:border-slate-900">
              {todoTasks.length === 0 ? (
                <div className="py-20 text-center text-xs text-slate-400 dark:text-slate-500">
                  Drag tasks here or clear backlog items.
                </div>
              ) : (
                todoTasks.map((t) => (
                  <div key={t.id} className="glass-card rounded-2xl p-4.5 space-y-3">
                    <h5 className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">{t.title}</h5>
                    <div className="flex justify-between items-center">
                      <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-md ${
                        t.priority === "high" ? "bg-rose-500/10 text-rose-500" : t.priority === "medium" ? "bg-amber-500/10 text-amber-500" : "bg-slate-500/10 text-slate-500"
                      }`}>
                        {t.priority}
                      </span>
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase">{t.category}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between gap-2">
                      <span className="text-[9px] text-slate-500 dark:text-slate-400 font-medium">Goal: {t.duration}m</span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => updateTask(t.id, { status: "in-progress" })}
                          className="px-2 py-0.5 bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400 text-[8px] font-bold rounded"
                        >
                          Start
                        </button>
                        <button 
                          onClick={() => deleteTask(t.id)}
                          className="p-1 text-slate-400 hover:text-rose-500 rounded"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Column 2: IN PROGRESS */}
          <div className="space-y-4">
            <div className="flex justify-between items-center px-2">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-indigo-500 animate-pulse" /> In Progress ({progressTasks.length})
              </h4>
            </div>

            <div className="space-y-3.5 min-h-[400px] rounded-3xl bg-slate-500/5 p-4 border border-slate-100 dark:border-slate-900">
              {progressTasks.length === 0 ? (
                <div className="py-20 text-center text-xs text-slate-400 dark:text-slate-500">
                  No tasks currently in flight.
                </div>
              ) : (
                progressTasks.map((t) => (
                  <div key={t.id} className="glass-card rounded-2xl p-4.5 space-y-3 border-l-2 border-indigo-500">
                    <h5 className="text-xs font-semibold text-slate-800 dark:text-slate-200 leading-snug">{t.title}</h5>
                    <div className="flex justify-between items-center">
                      <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded-md ${
                        t.priority === "high" ? "bg-rose-500/10 text-rose-500" : t.priority === "medium" ? "bg-amber-500/10 text-amber-500" : "bg-slate-500/10 text-slate-500"
                      }`}>
                        {t.priority}
                      </span>
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold uppercase">{t.category}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between gap-2">
                      <span className="text-[9px] text-slate-500 dark:text-slate-400 font-medium">Goal: {t.duration}m</span>
                      <div className="flex gap-1.5">
                        <button
                          onClick={() => updateTask(t.id, { completed: true, status: "completed" })}
                          className="px-2 py-0.5 bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400 text-[8px] font-bold rounded flex items-center gap-0.5"
                        >
                          <Check className="h-2.5 w-2.5" /> Clear
                        </button>
                        <button 
                          onClick={() => deleteTask(t.id)}
                          className="p-1 text-slate-400 hover:text-rose-500 rounded"
                        >
                          <Trash2 className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Column 3: COMPLETED */}
          <div className="space-y-4">
            <div className="flex justify-between items-center px-2">
              <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-emerald-500" /> Completed ({completedTasks.length})
              </h4>
            </div>

            <div className="space-y-3.5 min-h-[400px] rounded-3xl bg-slate-500/5 p-4 border border-slate-100 dark:border-slate-900">
              {completedTasks.length === 0 ? (
                <div className="py-20 text-center text-xs text-slate-400 dark:text-slate-500">
                  Completed items will show up here.
                </div>
              ) : (
                completedTasks.map((t) => (
                  <div key={t.id} className="glass-card rounded-2xl p-4.5 space-y-3 opacity-60">
                    <h5 className="text-xs font-semibold text-slate-400 line-through leading-snug">{t.title}</h5>
                    <div className="flex justify-between items-center">
                      <span className="text-[8px] font-bold uppercase bg-slate-500/10 text-slate-500 px-1.5 py-0.5 rounded-md">
                        {t.priority}
                      </span>
                      <span className="text-[9px] text-slate-400 font-semibold uppercase">{t.category}</span>
                    </div>
                    <div className="pt-2 border-t border-slate-100 dark:border-slate-850 flex items-center justify-between gap-2">
                      <span className="text-[9px] text-slate-400 font-medium">Goal: {t.duration}m</span>
                      <button 
                        onClick={() => deleteTask(t.id)}
                        className="p-1 text-slate-400 hover:text-rose-500 rounded"
                      >
                        <Trash2 className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

        </div>
      )}

      {/* AI Study Planner Tab View */}
      {activeTab === "planner" && (
        <div className="grid gap-6 lg:grid-cols-3">
          
          {/* Planner Setup parameters */}
          <div className="glass-card rounded-3xl p-6 h-fit space-y-5">
            <div>
              <h4 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-1">
                <BookOpen className="h-4.5 w-4.5 text-indigo-500" /> Syllabus AI Generator
              </h4>
              <p className="text-xs text-slate-500 mt-1">
                Type any curriculum target. AI will compile a custom roadmap linked with focus breaks.
              </p>
            </div>

            <form onSubmit={handleCreateStudyPlan} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Subject / Learning Topic</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Next.js Server Components or Organic Chem"
                  value={plannerForm.topic}
                  onChange={(e) => setPlannerForm(prev => ({ ...prev, topic: e.target.value }))}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Study Hours Per Day ({plannerForm.hours}h)</label>
                <input
                  type="range"
                  min="1"
                  max="6"
                  value={plannerForm.hours}
                  onChange={(e) => setPlannerForm(prev => ({ ...prev, hours: parseInt(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Duration ({plannerForm.days} days)</label>
                <input
                  type="range"
                  min="2"
                  max="7"
                  value={plannerForm.days}
                  onChange={(e) => setPlannerForm(prev => ({ ...prev, days: parseInt(e.target.value) }))}
                  className="w-full h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-500 via-indigo-600 to-violet-600 text-xs font-bold text-white rounded-xl shadow-lg transition"
              >
                Compile Roadmap
              </button>

            </form>
          </div>

          {/* Planner Roadmap Outputs */}
          <div className="lg:col-span-2 glass-card rounded-3xl p-6">
            <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-4.5 border-b border-slate-100 dark:border-slate-800 pb-3">
              Generated Study Roadmaps
            </h4>
            
            {!aiStudyPlan ? (
              <div className="py-24 text-center text-xs text-slate-400 dark:text-slate-500 space-y-2">
                <Sparkles className="h-8 w-8 text-indigo-400/40 mx-auto animate-pulse" />
                <p>Submit syllabus topic to build your custom timeline structure.</p>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <h3 className="text-base font-extrabold text-slate-800 dark:text-slate-100">
                    Syllabus: {aiStudyPlan.topic}
                  </h3>
                  <p className="text-[10px] text-indigo-500 font-bold uppercase mt-1">
                    Roadmap compiled on {new Date(aiStudyPlan.created).toLocaleDateString()}
                  </p>
                </div>

                <div className="space-y-4">
                  {aiStudyPlan.phases.map((p) => (
                    <div key={p.day} className="p-4 bg-slate-50/50 dark:bg-slate-900/30 border border-slate-100 dark:border-slate-850 rounded-2xl space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-bold text-slate-800 dark:text-slate-200">Day {p.day} schedule</span>
                        <span className="text-[10px] text-violet-500 font-bold uppercase">{p.focusTime} mins focus</span>
                      </div>
                      <h5 className="text-xs font-semibold text-indigo-500">{p.topic}</h5>
                      <ul className="space-y-1 pl-4 list-disc text-[11px] text-slate-500 dark:text-slate-400">
                        {p.tasks.map((t, idx) => <li key={idx}>{t}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>

              </div>
            )}
          </div>

        </div>
      )}

      {/* Task Creator Modal Overlay */}
      {showCreator && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white/95 p-6 shadow-2xl dark:border-slate-800 dark:bg-slate-950/95 text-slate-800 dark:text-white">
            
            <div className="flex justify-between items-center border-b border-slate-100 dark:border-slate-900 pb-3.5 mb-4">
              <h3 className="text-base font-bold flex items-center gap-1.5">
                <Plus className="h-5 w-5 text-indigo-500" /> Create Smart Task Item
              </h3>
              <button 
                onClick={() => setShowCreator(false)}
                className="text-xs text-slate-400 hover:text-slate-600 font-semibold"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-4">
              
              <div>
                <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Task title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Design relational data schemas"
                  value={taskForm.title}
                  onChange={(e) => setTaskForm(prev => ({ ...prev, title: e.target.value }))}
                  className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500 focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Category</label>
                  <select
                    value={taskForm.category}
                    onChange={(e) => setTaskForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs"
                  >
                    <option value="work">Work</option>
                    <option value="study">Study</option>
                    <option value="wellness">Wellness</option>
                    <option value="life">Personal Life</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Priority</label>
                  <select
                    value={taskForm.priority}
                    onChange={(e) => setTaskForm(prev => ({ ...prev, priority: e.target.value }))}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs"
                  >
                    <option value="high">High priority</option>
                    <option value="medium">Medium priority</option>
                    <option value="low">Low priority</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Allocated Mins</label>
                  <input
                    type="number"
                    min="5"
                    max="480"
                    value={taskForm.duration}
                    onChange={(e) => setTaskForm(prev => ({ ...prev, duration: parseInt(e.target.value) }))}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2">Deadline</label>
                  <input
                    type="date"
                    value={taskForm.deadline}
                    onChange={(e) => setTaskForm(prev => ({ ...prev, deadline: e.target.value }))}
                    className="w-full p-3 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-indigo-500"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-indigo-500 to-violet-600 hover:from-indigo-600 hover:to-violet-700 text-xs font-bold text-white rounded-xl shadow-lg transition duration-200"
              >
                Create Task Card
              </button>

            </form>

          </div>
        </div>
      )}

    </div>
  );
}
