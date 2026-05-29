"use client";

import React, { useState, useRef, useEffect } from "react";
import { 
  Send, 
  Sparkles, 
  Smile, 
  Settings, 
  Bot, 
  User, 
  BrainCircuit, 
  Volume2, 
  Mic, 
  Loader2,
  ListTodo,
  TrendingDown
} from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function AIChatPage() {
  const { 
    moodLogs, 
    tasks, 
    optimizeScheduleAI, 
    addNotification, 
    settings, 
    isVoiceActive, 
    setIsVoiceActive 
  } = useApp();

  const [messages, setMessages] = useState([
    { role: "assistant", content: "Hey Preet, I'm MindMesh. I'm here as your emotion-aware companion. I noticed you logged feeling slightly fatigued earlier. How is your cognitive bandwidth holding up? Shall we optimize your tasks?" }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  
  // Real-time sentiment predictor based on current typing input
  const [liveSentiment, setLiveSentiment] = useState({ mood: "Focused", score: 25 });
  const [botPersona, setBotPersona] = useState(settings.aiPersona || "supportive");

  const chatEndRef = useRef(null);

  // Auto-scroll chat
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Real-time typing sentiment classification
  const handleTyping = (e) => {
    const text = e.target.value;
    setInputText(text);

    if (!text.trim()) {
      setLiveSentiment({ mood: "Focused", score: 25 });
      return;
    }

    // Heuristics analyzer on the fly
    const lower = text.toLowerCase();
    let score = 25;
    let mood = "Focused";

    if (lower.match(/(stressed|overwhelmed|worry|anxious|deadline|worrying|pressure|tired|sleep|exhausted|burnout|burnt)/)) {
      score = 72;
      mood = "Stressed";
    } else if (lower.match(/(happy|great|good|awesome|yes|glad|perfect)/)) {
      score = 15;
      mood = "Happy";
    }

    setLiveSentiment({ mood, score });
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userMessage = { role: "user", content: inputText };
    const updatedMessages = [...messages, userMessage];
    setMessages(updatedMessages);
    setInputText("");
    setIsTyping(true);

    try {
      // API call to our `/api/chat` route
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedMessages,
          currentMood: moodLogs.length > 0 ? moodLogs[0] : { mood: "Focused", stressScore: 35 }
        })
      });

      if (response.ok) {
        const data = await response.json();
        setIsTyping(false);
        setMessages(prev => [...prev, { role: "assistant", content: data.reply, actions: data.suggestedActions }]);
        
        // Add a notification if AI analyzed user stress change
        if (data.emotion && (data.emotion.mood === "Stressed" || data.emotion.mood === "Burnout Risk")) {
          addNotification("wellness", `AI Companion detected high stress markers: ${data.emotion.stressScore}% index.`);
        }
      } else {
        throw new Error("API call failed");
      }

    } catch (err) {
      console.error("Chat error, falling back:", err);
      setIsTyping(false);
      // Hardcoded fallback
      setMessages(prev => [...prev, {
        role: "assistant",
        content: "I ran into a minor synchronization lag, Preet. However, I highly recommend checking out your **smart task scheduler** or logging a 5-minute Pomodoro break to reduce cognitive friction.",
        actions: ["Optimize Task List", "Start 5m Breathing Session"]
      }]);
    }
  };

  // Trigger quick recommendations
  const handleQuickAction = (action) => {
    if (action === "Optimize Task List") {
      optimizeScheduleAI();
    } else if (action === "Start 5m Breathing Session") {
      window.location.href = "/dashboard/focus";
    } else if (action === "Start 25m Focus Block") {
      window.location.href = "/dashboard/focus";
    } else {
      addNotification("info", `Initiated quick response action: ${action}`);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-4 h-[calc(100vh-140px)]">
      
      {/* Left 3 Cols: Conversational Bubble Area */}
      <div className="lg:col-span-3 flex flex-col glass-card rounded-3xl overflow-hidden h-full border border-slate-200/80 dark:border-slate-800/60 bg-white/70 dark:bg-slate-950/70">
        
        {/* Chat header */}
        <div className="px-6 py-4.5 border-b border-slate-100 dark:border-slate-800/80 bg-slate-50/50 dark:bg-slate-900/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-tr from-indigo-500 to-violet-600 shadow-md shadow-indigo-500/10">
              <Bot className="h-5 w-5 text-white" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                MindMesh AI <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              </h3>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-semibold uppercase tracking-wider">
                Persona: {botPersona}
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            {["supportive", "minimalist"].map(p => (
              <button
                key={p}
                onClick={() => setBotPersona(p)}
                className={`px-2 py-1 text-[9px] font-bold uppercase rounded-md border ${
                  botPersona === p 
                    ? "bg-indigo-500 border-indigo-500 text-white shadow-sm" 
                    : "border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900"
                }`}
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Scrollable conversation bubblers */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((m, idx) => {
            const isBot = m.role === "assistant";
            return (
              <div 
                key={idx}
                className={`flex gap-3.5 max-w-[85%] ${isBot ? "mr-auto" : "ml-auto flex-row-reverse"}`}
              >
                <div className={`flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl text-white ${
                  isBot ? "bg-indigo-500 shadow-sm shadow-indigo-500/10" : "bg-violet-600"
                }`}>
                  {isBot ? <Bot className="h-4.5 w-4.5" /> : <User className="h-4.5 w-4.5" />}
                </div>
                <div>
                  <div className={`p-4.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                    isBot 
                      ? "bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-800 dark:text-slate-150 rounded-tl-sm" 
                      : "bg-indigo-600 text-white rounded-tr-sm"
                  }`}>
                    {m.content}
                  </div>

                  {/* Actions suggestions nested inside chatbot cards */}
                  {isBot && m.actions && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {m.actions.map((act) => (
                        <button
                          key={act}
                          onClick={() => handleQuickAction(act)}
                          className="px-3 py-1.5 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:bg-indigo-400/10 dark:hover:bg-indigo-400/20 dark:text-indigo-400 text-[10px] font-bold rounded-lg transition"
                        >
                          {act}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3.5 mr-auto max-w-[80%]">
              <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl bg-indigo-500 text-white shadow-sm">
                <Bot className="h-4.5 w-4.5" />
              </div>
              <div className="flex items-center gap-1.5 p-4.5 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-2xl rounded-tl-sm">
                <Loader2 className="h-4 w-4 animate-spin text-indigo-500" />
                <span className="text-[11px] text-slate-400 font-semibold">MindMesh is composing response...</span>
              </div>
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Typing message footer */}
        <div className="p-4 bg-slate-50/50 dark:bg-slate-900/30 border-t border-slate-100 dark:border-slate-800/80">
          
          {/* Live Sentiment display badge based on input text */}
          {inputText && (
            <div className="mb-2 flex items-center justify-between px-2">
              <span className="text-[9px] font-semibold text-slate-400 flex items-center gap-1">
                <Smile className="h-3 w-3" /> Real-time typing sentiment check:
              </span>
              <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-md ${
                liveSentiment.mood === "Stressed" ? "bg-rose-500/10 text-rose-500 animate-pulse" : liveSentiment.mood === "Happy" ? "bg-emerald-500/10 text-emerald-500" : "bg-indigo-500/10 text-indigo-500"
              }`}>
                {liveSentiment.mood} ({liveSentiment.score}% stress)
              </span>
            </div>
          )}

          <form onSubmit={handleSendMessage} className="flex gap-2.5">
            <input
              type="text"
              value={inputText}
              onChange={handleTyping}
              placeholder="Tell MindMesh how you are feeling... e.g. 'I feel so stressed'"
              className="flex-1 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-xs focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="h-10 w-10 shrink-0 bg-indigo-500 hover:bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/15 disabled:opacity-40 disabled:shadow-none transition duration-200"
            >
              <Send className="h-4.5 w-4.5" />
            </button>
          </form>
        </div>

      </div>

      {/* Right Col: AI parameters info dashboard */}
      <div className="hidden lg:block space-y-6">
        
        {/* Holographic voice assistant wave block */}
        <div className="glass-card rounded-3xl p-5 relative overflow-hidden bg-slate-900 border border-slate-800 text-white text-center">
          <div className="absolute top-0 right-0 h-24 w-24 rounded-full bg-violet-500/5 blur-2xl" />
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3.5 flex items-center justify-center gap-1.5">
            <Volume2 className="h-4 w-4 text-violet-400" /> Aura Voice AI
          </h4>
          
          <div className="my-5 flex justify-center items-center gap-1.5 h-10">
            {[...Array(6)].map((_, i) => (
              <div 
                key={i} 
                className={`w-1 rounded-full bg-gradient-to-t from-indigo-400 to-violet-500 ${
                  isVoiceActive ? "animate-wave" : "bg-slate-800 h-2"
                }`}
                style={{ 
                  height: isVoiceActive ? `${10 + Math.sin(i) * 20}px` : "6px",
                  animationDelay: `${i * 0.15}s`
                }}
              />
            ))}
          </div>

          <button
            onClick={() => {
              setIsVoiceActive(!isVoiceActive);
              addNotification("info", isVoiceActive ? "Voice Aura closed." : "Voice assistant Aura initialized.");
            }}
            className={`w-full py-2.5 text-xs font-bold rounded-xl flex items-center justify-center gap-2 border transition ${
              isVoiceActive 
                ? "bg-rose-500 border-rose-500 text-white shadow-md animate-pulse" 
                : "border-slate-800 hover:bg-slate-800 text-slate-300"
            }`}
          >
            <Mic className="h-4 w-4" /> {isVoiceActive ? "Aura listening..." : "Activate Voice Aura"}
          </button>
        </div>

        {/* Cognitive AI scheduler controller */}
        <div className="glass-card rounded-3xl p-5 space-y-4">
          <h4 className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
            <BrainCircuit className="h-4 w-4 text-indigo-500" /> Schedule AI
          </h4>
          <p className="text-[10px] text-slate-500 leading-relaxed">
            The AI automatically monitors conversational keywords for vocal distress or syntax exhaustion. When stress logs exceed 70%, we prioritize breathing breaks.
          </p>
          <button
            onClick={optimizeScheduleAI}
            className="w-full py-3 bg-indigo-500/10 hover:bg-indigo-500/20 text-indigo-600 dark:bg-indigo-400/10 dark:hover:bg-indigo-400/20 dark:text-indigo-400 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5"
          >
            <ListTodo className="h-4 w-4" /> Trigger Auto-Optimize
          </button>
        </div>

      </div>

    </div>
  );
}
