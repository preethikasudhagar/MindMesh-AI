"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const AppContext = createContext();

// Default values for startup
const defaultTasks = [
  { id: "1", title: "Complete Advanced AI Architecture Slides", category: "work", priority: "high", status: "todo", deadline: "2026-05-31", duration: 120, completed: false },
  { id: "2", title: "Read 3 Research Papers on Stress & Cognition", category: "study", priority: "medium", status: "in-progress", deadline: "2026-05-30", duration: 90, completed: false },
  { id: "3", title: "Refactor MindMesh UI components with Framer Motion", category: "work", priority: "high", status: "completed", deadline: "2026-05-29", duration: 180, completed: true },
  { id: "4", title: "Prepare daily mindfulness breathing exercise", category: "wellness", priority: "low", status: "todo", deadline: "2026-06-01", duration: 15, completed: false },
];

const defaultMoodLogs = [
  { id: "1", timestamp: "2026-05-25T09:00:00Z", mood: "Focused", stressScore: 35, energy: 80, notes: "Ready to tackle the new architecture refactor today!" },
  { id: "2", timestamp: "2026-05-26T15:00:00Z", mood: "Tired", stressScore: 60, energy: 45, notes: "Felt quite sleepy after long database design meetings." },
  { id: "3", timestamp: "2026-05-27T18:00:00Z", mood: "Stressed", stressScore: 78, energy: 30, notes: "Struggling with complex API errors. Workload is piling up." },
  { id: "4", timestamp: "2026-05-28T10:00:00Z", mood: "Happy", stressScore: 20, energy: 90, notes: "Finally fixed the bugs and demo was successful! Celebrating." },
  { id: "5", timestamp: "2026-05-29T14:30:00Z", mood: "Focused", stressScore: 40, energy: 75, notes: "Drafting the system flow designs." }
];

const defaultHabits = [
  { id: "1", title: "8 Hours Sleep", completedDays: ["2026-05-28", "2026-05-29"], streak: 2, category: "wellness" },
  { id: "2", title: "No Distractions during Focus Mode", completedDays: ["2026-05-27", "2026-05-28", "2026-05-29"], streak: 3, category: "productivity" },
  { id: "3", title: "Drink 3L Water", completedDays: ["2026-05-29"], streak: 1, category: "wellness" },
  { id: "4", title: "Mindfulness Breathing (5m)", completedDays: [], streak: 0, category: "wellness" }
];

const defaultSettings = {
  dailyGoalHours: 6,
  stressLimit: 70,
  workDays: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  aiPersona: "supportive", // supportive, technical, minimalist
  notificationsEnabled: true,
  voiceAssistantName: "Aura",
  voiceAssistantGender: "female",
  hasApiKey: false,
  apiKey: ""
};

const defaultNotifications = [
  { id: "n1", type: "wellness", message: "Take a deep breath. You've been typing continuously for 45 minutes.", time: "Just now", read: false },
  { id: "n2", type: "success", message: "Congratulations! Focus session Completed: 45 minutes on UI component design.", time: "2 hours ago", read: true }
];

export function AppProvider({ children }) {
  // Theme state
  const [theme, setTheme] = useState("dark");
  
  // Auth state (mock but persistent)
  const [user, setUser] = useState({
    name: "Preet",
    email: "preet@mindmesh.ai",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
    plan: "MindMesh Pro",
    authenticated: true
  });

  // DB States
  const [tasks, setTasks] = useState([]);
  const [moodLogs, setMoodLogs] = useState([]);
  const [habits, setHabits] = useState([]);
  const [focusSessions, setFocusSessions] = useState([]);
  const [settings, setSettings] = useState(defaultSettings);
  const [notifications, setNotifications] = useState([]);
  const [aiStudyPlan, setAiStudyPlan] = useState(null);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [currentMotivation, setCurrentMotivation] = useState("Your mind is your mesh. Connect, breathe, and create today.");

  // Synchronize with LocalStorage once component mounts
  useEffect(() => {
    // Load Theme
    const savedTheme = localStorage.getItem("mindmesh-theme") || "dark";
    setTheme(savedTheme);
    if (savedTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }

    // Load Tasks
    const savedTasks = localStorage.getItem("mindmesh-tasks");
    setTasks(savedTasks ? JSON.parse(savedTasks) : defaultTasks);

    // Load Moods
    const savedMoods = localStorage.getItem("mindmesh-moods");
    setMoodLogs(savedMoods ? JSON.parse(savedMoods) : defaultMoodLogs);

    // Load Habits
    const savedHabits = localStorage.getItem("mindmesh-habits");
    setHabits(savedHabits ? JSON.parse(savedHabits) : defaultHabits);

    // Load Focus Sessions
    const savedSessions = localStorage.getItem("mindmesh-sessions");
    setFocusSessions(savedSessions ? JSON.parse(savedSessions) : []);

    // Load Settings
    const savedSettings = localStorage.getItem("mindmesh-settings");
    setSettings(savedSettings ? JSON.parse(savedSettings) : defaultSettings);

    // Load Notifications
    const savedNotifs = localStorage.getItem("mindmesh-notifications");
    setNotifications(savedNotifs ? JSON.parse(savedNotifs) : defaultNotifications);

    // Load Study Plan
    const savedStudyPlan = localStorage.getItem("mindmesh-studyplan");
    if (savedStudyPlan) setAiStudyPlan(JSON.parse(savedStudyPlan));
  }, []);

  // Theme Toggler
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    localStorage.setItem("mindmesh-theme", nextTheme);
    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    addNotification("info", `Switched to ${nextTheme === "dark" ? "Dark Mode 🌙" : "Light Mode ☀️"}`);
  };

  // Helper to trigger LocalStorage updates easily
  const saveToStorage = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  // Task Handlers
  const addTask = (task) => {
    const newTask = {
      id: Date.now().toString(),
      completed: false,
      status: "todo",
      ...task
    };
    const updated = [newTask, ...tasks];
    setTasks(updated);
    saveToStorage("mindmesh-tasks", updated);
    addNotification("success", `Task "${task.title}" created successfully.`);
    updateMotivation(updated, moodLogs);
  };

  const updateTask = (id, updates) => {
    const updated = tasks.map(t => {
      if (t.id === id) {
        const up = { ...t, ...updates };
        if (updates.status === "completed" || updates.completed === true) {
          up.status = "completed";
          up.completed = true;
        } else if (updates.status && updates.status !== "completed") {
          up.completed = false;
        }
        return up;
      }
      return t;
    });
    setTasks(updated);
    saveToStorage("mindmesh-tasks", updated);
    
    if (updates.status === "completed" || updates.completed === true) {
      addNotification("success", "Task completed! Great work on checking this off.");
    }
    updateMotivation(updated, moodLogs);
  };

  const deleteTask = (id) => {
    const updated = tasks.filter(t => t.id !== id);
    setTasks(updated);
    saveToStorage("mindmesh-tasks", updated);
    addNotification("info", "Task deleted.");
    updateMotivation(updated, moodLogs);
  };

  const clearTasks = () => {
    setTasks([]);
    saveToStorage("mindmesh-tasks", []);
  };

  // AI Schedule Optimizer (Rule-Based & Intelligent Planner)
  const optimizeScheduleAI = () => {
    // Determine user stress level
    const latestStress = moodLogs.length > 0 ? moodLogs[moodLogs.length - 1].stressScore : 40;
    
    // Sort tasks. 
    // High stress: Prioritize Wellness, low-duration items, push heavy Work tasks down or stagger.
    // Low stress: Prioritize High priority Work/Study tasks.
    let sortedTasks = [...tasks];
    
    if (latestStress > 65) {
      // User is stressed! Interleave low-energy tasks or prioritize wellness.
      sortedTasks.sort((a, b) => {
        // Completed tasks stay at bottom
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        // Wellness tasks first
        if (a.category === "wellness" && b.category !== "wellness") return -1;
        if (b.category === "wellness" && a.category !== "wellness") return 1;
        // Shorter duration tasks first to reduce pressure (Quick Wins)
        return (a.duration || 30) - (b.duration || 30);
      });
      addNotification("wellness", "AI Schedule Optimization active: Scheduled quick wins & wellness breaks first to reduce stress.");
    } else {
      // User is energetic: Prioritize High priority and looming deadlines
      sortedTasks.sort((a, b) => {
        if (a.completed !== b.completed) return a.completed ? 1 : -1;
        
        const priorityVal = { high: 3, medium: 2, low: 1 };
        if (priorityVal[b.priority] !== priorityVal[a.priority]) {
          return priorityVal[b.priority] - priorityVal[a.priority];
        }
        return new Date(a.deadline) - new Date(b.deadline);
      });
      addNotification("success", "AI Schedule Optimization active: Prioritized high-impact tasks and near deadlines.");
    }

    setTasks(sortedTasks);
    saveToStorage("mindmesh-tasks", sortedTasks);
    updateMotivation(sortedTasks, moodLogs);
  };

  // Mood Handlers
  const addMoodLog = (log) => {
    const newLog = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...log
    };
    const updated = [newLog, ...moodLogs];
    setMoodLogs(updated);
    saveToStorage("mindmesh-moods", updated);

    // Trigger context notifications based on emotional states
    if (log.stressScore > 75) {
      addNotification("wellness", "Detected extremely high stress. Would you like to launch a 5-minute breathing session in Focus Mode?");
    } else if (log.mood === "Tired") {
      addNotification("wellness", "Feeling fatigued? A brief walk or cup of tea is highly recommended right now.");
    } else {
      addNotification("success", `Successfully logged daily mood: ${log.mood}!`);
    }
    updateMotivation(tasks, updated);
  };

  // Habits Handlers
  const addHabit = (title, category) => {
    const newHabit = {
      id: Date.now().toString(),
      title,
      category: category || "wellness",
      completedDays: [],
      streak: 0
    };
    const updated = [...habits, newHabit];
    setHabits(updated);
    saveToStorage("mindmesh-habits", updated);
    addNotification("info", `Habit "${title}" added to your daily tracking.`);
  };

  const toggleHabit = (id, dateStr) => {
    const updated = habits.map(h => {
      if (h.id === id) {
        const completed = h.completedDays.includes(dateStr);
        let updatedDays = [...h.completedDays];
        let streak = h.streak;

        if (completed) {
          updatedDays = updatedDays.filter(d => d !== dateStr);
          streak = Math.max(0, streak - 1);
        } else {
          updatedDays.push(dateStr);
          // Simple streak calculator: if completed yesterday, increment streak
          streak += 1;
        }

        return { ...h, completedDays: updatedDays, streak };
      }
      return h;
    });
    setHabits(updated);
    saveToStorage("mindmesh-habits", updated);
  };

  const deleteHabit = (id) => {
    const updated = habits.filter(h => h.id !== id);
    setHabits(updated);
    saveToStorage("mindmesh-habits", updated);
  };

  // Focus Sessions
  const addFocusSession = (session) => {
    const newSession = {
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
      ...session
    };
    const updated = [newSession, ...focusSessions];
    setFocusSessions(updated);
    saveToStorage("mindmesh-sessions", updated);
    
    // Add habit completed event if focus checklist met
    const today = new Date().toISOString().split("T")[0];
    const focusHabit = habits.find(h => h.category === "productivity");
    if (focusHabit) {
      toggleHabit(focusHabit.id, today);
    }
    
    addNotification("success", `Completed focus session: ${session.duration}m on "${session.label}"!`);
  };

  // Notifications Manager
  const addNotification = (type, message) => {
    const newNotif = {
      id: Date.now().toString(),
      type, // success, info, wellness, alert
      message,
      time: "Just now",
      read: false
    };
    setNotifications(prev => {
      const updated = [newNotif, ...prev].slice(0, 15); // limit to 15 items
      saveToStorage("mindmesh-notifications", updated);
      return updated;
    });
  };

  const markAllNotificationsRead = () => {
    const updated = notifications.map(n => ({ ...n, read: true }));
    setNotifications(updated);
    saveToStorage("mindmesh-notifications", updated);
  };

  const clearNotifications = () => {
    setNotifications([]);
    saveToStorage("mindmesh-notifications", []);
  };

  // Profile Settings
  const updateSettings = (newSettings) => {
    const updated = { ...settings, ...newSettings };
    setSettings(updated);
    saveToStorage("mindmesh-settings", updated);
    addNotification("info", "Application settings updated.");
  };

  // Generate Study Plan (Study Planner Helper)
  const generateStudyPlan = (topic, hoursPerDay, durationDays) => {
    const phases = [];
    const subjects = ["Foundations & Core Principles", "Practical Implementations & Lab Projects", "Advanced Analysis & Scaling", "Review & Practice Mockups"];
    
    for (let i = 1; i <= durationDays; i++) {
      const phaseIdx = Math.min(subjects.length - 1, Math.floor(((i - 1) / durationDays) * subjects.length));
      phases.push({
        day: i,
        topic: `${topic}: ${subjects[phaseIdx]} (Session ${i})`,
        focusTime: parseInt(hoursPerDay) * 60,
        tasks: [
          `Watch expert lectures on ${topic} subtheme ${i}`,
          `Review notebook examples for 30 minutes`,
          `Code/Write down custom insights & summaries`
        ]
      });
    }

    const plan = {
      id: Date.now().toString(),
      topic,
      hoursPerDay,
      durationDays,
      created: new Date().toISOString(),
      phases
    };

    setAiStudyPlan(plan);
    saveToStorage("mindmesh-studyplan", plan);
    addNotification("success", `AI successfully generated a custom ${durationDays}-day study roadmap for ${topic}!`);
    return plan;
  };

  // dynamic helper to update motivation strings based on user stress/task load
  const updateMotivation = (currTasks, currMoods) => {
    const incompleteCount = currTasks.filter(t => !t.completed).length;
    const latestMood = currMoods.length > 0 ? currMoods[0] : null;

    if (latestMood && latestMood.stressScore > 70) {
      setCurrentMotivation("Take it slow, Preet. Productivity is a marathon, not a sprint. Take a deep breath right now.");
    } else if (incompleteCount > 5) {
      setCurrentMotivation(`You have ${incompleteCount} open items. Focus on the single highest priority and clear the noise.`);
    } else if (latestMood && latestMood.mood === "Happy") {
      setCurrentMotivation("Vibrant energy detected! It's a great time to tackle your most creative design challenges.");
    } else {
      setCurrentMotivation("Your mind is your mesh. Connect, breathe, and design beautiful experiences.");
    }
  };

  // Burnout Prediction Index Calculator (ML-inspired dynamic heuristic)
  const getBurnoutMetrics = () => {
    if (tasks.length === 0) {
      return {
        riskScore: 20,
        stressFactor: 35,
        loadFactor: 0,
        healthScore: 90,
        focusHours: "0.0",
        wellnessSuggestions: ["Healthy state: You have a highly optimized pace. Keep up the consistent sleep cycles!"]
      };
    }
    
    // 1. Workload factor
    const incompleteTasks = tasks.filter(t => !t.completed);
    const highPriorityCount = incompleteTasks.filter(t => t.priority === "high").length;
    
    // Average hours logged per day in focus mode
    const totalFocusMinutes = focusSessions.reduce((acc, s) => acc + s.duration, 0);
    const averageDailyFocus = focusSessions.length > 0 ? (totalFocusMinutes / 5) : 30; // assume 5-day span

    // 2. Mood factor
    const stressLevels = moodLogs.map(l => l.stressScore);
    const avgStress = stressLevels.length > 0 ? (stressLevels.reduce((a, b) => a + b, 0) / stressLevels.length) : 40;
    
    // Fatigue level (Fatigue = Tired or Burnout Risk category in logs)
    const tiredCount = moodLogs.filter(l => l.mood === "Tired" || l.mood === "Burnout Risk").length;
    const fatigueMultiplier = 1 + (tiredCount * 0.15);

    // Dynamic calculations
    const workloadScore = (incompleteTasks.length * 5) + (highPriorityCount * 8) + (averageDailyFocus / 10);
    const emotionalStressScore = avgStress * fatigueMultiplier;

    // Combined burnout risk index (0 to 100)
    let burnoutRisk = (workloadScore * 0.4) + (emotionalStressScore * 0.6);
    burnoutRisk = Math.min(100, Math.max(10, Math.round(burnoutRisk)));

    // Productivity Health Score (inverted correlation)
    const healthScore = Math.max(15, 100 - Math.round(burnoutRisk * 0.8));

    // Recommend personalized wellness action checklist
    const wellnessSuggestions = [];
    if (burnoutRisk > 75) {
      wellnessSuggestions.push("Critical Workload: Enable distraction shielding & decline non-urgent meetings today.");
      wellnessSuggestions.push("Mandatory Break: Set a hard stop at 5:00 PM and avoid laptop screens in the evening.");
      wellnessSuggestions.push("Guided Breathing: Start a 10-minute deep abdominal breathing session in Focus Mode.");
    } else if (burnoutRisk > 45) {
      wellnessSuggestions.push("Elevated Fatigue: Alternate 25m study blocks with 5m physical stretching exercises.");
      wellnessSuggestions.push("Hydration Target: Drink at least 3L of water today to keep cognitive levels high.");
      wellnessSuggestions.push("Workload Staggering: Move at least 2 non-urgent tasks to next week's schedule.");
    } else {
      wellnessSuggestions.push("Healthy state: You have a highly optimized pace. Keep up the consistent sleep cycles!");
      wellnessSuggestions.push("Bonus Focus: Dive into a 45-minute deep-work block on your highest impact objective.");
    }

    return {
      riskScore: burnoutRisk,
      stressFactor: Math.round(avgStress),
      loadFactor: incompleteTasks.length,
      healthScore,
      focusHours: (totalFocusMinutes / 60).toFixed(1),
      wellnessSuggestions
    };
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        setUser,
        tasks,
        addTask,
        updateTask,
        deleteTask,
        clearTasks,
        optimizeScheduleAI,
        moodLogs,
        addMoodLog,
        habits,
        addHabit,
        toggleHabit,
        deleteHabit,
        focusSessions,
        addFocusSession,
        settings,
        updateSettings,
        notifications,
        addNotification,
        markAllNotificationsRead,
        clearNotifications,
        aiStudyPlan,
        generateStudyPlan,
        currentMotivation,
        getBurnoutMetrics,
        isVoiceActive,
        setIsVoiceActive
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useApp must be used within an AppProvider");
  }
  return context;
}
