import { GoogleGenAI } from "@google/generative-ai";

// Simple high-performance Keyword-based Sentiment & Emotion NLP Classifier
function analyzeSentiment(text) {
  const lowercase = text.toLowerCase();
  
  // Keyword maps
  const stressKeywords = ["stress", "stressed", "anxious", "pressure", "overwhelmed", "deadline", "worry", "worried", "panicked", "panic", "scared", "mess"];
  const tiredKeywords = ["tired", "sleepy", "fatigue", "exhausted", "lazy", "drain", "drained", "sluggish", "sleep", "rest", "weary"];
  const burnoutKeywords = ["burnout", "burnt out", "give up", "quit", "cannot do this", "can't do this", "overworked", "too much", "breaking point", "collapse"];
  const focusKeywords = ["focus", "focused", "concentrate", "flow", "study", "code", "coding", "work", "productive", "efficient", "complete"];
  const happyKeywords = ["happy", "good", "great", "awesome", "excited", "glad", "wonderful", "celebrate", "proud", "amazing", "yes", "completed"];

  let scores = { stressed: 0, tired: 0, burnout: 0, focused: 0, happy: 0 };

  // Calculate scores
  stressKeywords.forEach(w => { if (lowercase.includes(w)) scores.stressed += 2; });
  tiredKeywords.forEach(w => { if (lowercase.includes(w)) scores.tired += 2; });
  burnoutKeywords.forEach(w => { if (lowercase.includes(w)) scores.burnout += 3; });
  focusKeywords.forEach(w => { if (lowercase.includes(w)) scores.focused += 1.5; });
  happyKeywords.forEach(w => { if (lowercase.includes(w)) scores.happy += 2; });

  // Find dominant emotion
  let dominant = "Focused"; // default
  let maxScore = 0;

  Object.entries(scores).forEach(([mood, val]) => {
    if (val > maxScore) {
      maxScore = val;
      dominant = mood;
    }
  });

  if (maxScore === 0) {
    // Contextual fallback: general text length or punctuation
    if (lowercase.length > 150) dominant = "Focused";
    else dominant = "Neutral";
  }

  // Map to core categories
  const moodMapping = {
    happy: "Happy",
    focused: "Focused",
    stressed: "Stressed",
    tired: "Tired",
    burnout: "Burnout Risk",
    Neutral: "Focused"
  };

  const finalMood = moodMapping[dominant] || "Focused";
  
  // Stress score generation
  let stressScore = 30; // base
  if (finalMood === "Stressed") stressScore = 70 + Math.min(25, maxScore * 5);
  else if (finalMood === "Burnout Risk") stressScore = 85 + Math.min(14, maxScore * 4);
  else if (finalMood === "Tired") stressScore = 50 + Math.min(15, maxScore * 5);
  else if (finalMood === "Happy") stressScore = 15;
  else if (finalMood === "Focused") stressScore = 35;

  return { mood: finalMood, stressScore };
}

// Fallback high-fidelity NLP response template engine
function getMockResponse(message, analyzed) {
  const msg = message.toLowerCase();
  const mood = analyzed.mood;

  // Question pattern matcher
  if (msg.includes("task") || msg.includes("schedule") || msg.includes("optimize")) {
    if (mood === "Stressed" || mood === "Burnout Risk") {
      return {
        reply: "You seem quite stressed under your current workload. I highly suggest we use **AI Schedule Optimization** to defer any non-essential high-priority items and prioritize a 5-minute wellness break. Would you like me to rearrange your tasks to create some breathing room?",
        suggestedActions: ["Optimize Task List", "Start 5m Breathing Session"],
        emotion: analyzed
      };
    }
    return {
      reply: "Excellent! You are in a highly focused state right now. I've analyzed your task pipeline and recommend tackling the **Advanced AI Slides** today while your cognitive bandwidth is peak. Let's start a 25-minute Pomodoro focus block to get standard items cleared!",
      suggestedActions: ["Start 25m Focus Block", "View Study Planner"],
      emotion: analyzed
    };
  }

  if (msg.includes("focus") || msg.includes("study") || msg.includes("pomodoro")) {
    return {
      reply: "Focus Mode is ready. I can activate the custom **Pomodoro Visual Timer** for you. It's set to 25 minutes of deep focus followed by a 5-minute mental break. I can also play ambient white noise or rain sounds to shield your auditory space.",
      suggestedActions: ["Open Focus Mode", "Generate Study Plan"],
      emotion: analyzed
    };
  }

  if (msg.includes("tired") || msg.includes("fatigue") || msg.includes("sleep")) {
    return {
      reply: "I hear you, Preet. Feeling fatigued is your brain's signal that it's depleted of essential energy. Let's do this: instead of pushing through, let's take a mandatory 10-minute break. I have added a wellness recommendation in your Burnout panel. Remember, resting is part of the work.",
      suggestedActions: ["Log Exhaustion Mood", "Start Ambient Audio"],
      emotion: analyzed
    };
  }

  // Mood-dependent responses
  if (mood === "Stressed") {
    return {
      reply: "I noticed a slightly stressed tone in your message. When anxiety runs high, the prefrontal cortex becomes overloaded. Let's break your immediate targets into micro-steps. Focus only on one single task for the next 15 minutes. How can I help you simplify your current block?",
      suggestedActions: ["View Stress Analytics", "Simplify Tasks"],
      emotion: analyzed
    };
  }
  
  if (mood === "Burnout Risk") {
    return {
      reply: "Hey, I'm detecting significant signs of burnout in your words. Your health and wellness always come first. Please consider halting heavy workloads today. I highly recommend logging a 'Burnout Risk' in your analytics dashboard and taking the evening off. Let's generate a lightweight schedule for tomorrow.",
      suggestedActions: ["Activate Recovery Mode", "Take Wellness Break"],
      emotion: analyzed
    };
  }

  if (mood === "Happy") {
    return {
      reply: "I love the positive momentum! You're feeling vibrant and accomplished. This positive mood state is the ultimate booster for creative brainstorms and architectural designs. What exciting breakthrough or project are you working on right now?",
      suggestedActions: ["Celebrate Task Completion", "Log Focus Log"],
      emotion: analyzed
    };
  }

  // General default response
  return {
    reply: "I'm here as your MindMesh companion. I can help you analyze your burnout index, schedule study tasks, start custom focus Pomodoros, and track emotional wellness. What's on your mind today, Preet?",
    suggestedActions: ["Analyze Burnout Risk", "Smart Task Planner"],
    emotion: analyzed
  };
}

export async function POST(req) {
  try {
    const { messages, currentMood } = await req.json();
    if (!messages || messages.length === 0) {
      return new Response(JSON.stringify({ error: "No messages provided" }), { status: 400 });
    }

    const latestMessageObj = messages[messages.length - 1];
    const latestMessage = latestMessageObj.content;

    // 1. Analyze Sentiment using NLP heuristic
    const analyzed = analyzeSentiment(latestMessage);

    // 2. Check if Google Gemini API Key exists
    const apiKey = process.env.GEMINI_API_KEY;
    
    if (apiKey) {
      try {
        // Standard API Call to Gemini using native fetch for high reliability
        // We use gemini-1.5-flash as it is fast, stable, and highly capable
        const systemPrompt = `You are "MindMesh AI", a state-of-the-art supportive, intelligent, and highly empathetic emotion-aware productivity mentor.
The user's name is Preet.
You must analyze their emotional state and workload, detect if they are stressed, tired, focused, happy, or at risk of burnout, and adjust your tone accordingly.
If they seem highly stressed or fatigued, be gentle, encourage breaks, and suggest task rescheduling. 
If they are energetic and focused, encourage high-impact creative work and starting Pomodoro sessions.
Always sound premium, startup-grade, modern, and direct. Avoid generic platitudes. Give actionable suggestions.

Analyzed User Sentiment for this message:
- Detected Mood: ${analyzed.mood}
- Stress Index: ${analyzed.stressScore}/100

Format your reply in elegant markdown with bold points. Make your answers concise (2-4 sentences max) because they are viewed inside a sleek dashboard widget.`;

        const response = await fetch(
          `https://generativelapis.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [
                { role: "user", parts: [{ text: systemPrompt }] },
                ...messages.map(m => ({
                  role: m.role === "assistant" ? "model" : "user",
                  parts: [{ text: m.content }]
                }))
              ],
              generationConfig: {
                temperature: 0.7,
                maxOutputTokens: 250
              }
            })
          }
        );

        if (response.ok) {
          const data = await response.json();
          const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;
          
          if (reply) {
            // Determine custom actions based on detected mood
            let suggestedActions = ["Smart Task Planner", "Start Pomodoro"];
            if (analyzed.mood === "Stressed" || analyzed.mood === "Burnout Risk") {
              suggestedActions = ["Optimize Task List", "Start 5m Breathing Session"];
            } else if (analyzed.mood === "Happy") {
              suggestedActions = ["Log Accomplishment", "View Reports"];
            }

            return new Response(
              JSON.stringify({
                reply: reply.trim(),
                suggestedActions,
                emotion: analyzed
              }),
              { status: 200, headers: { "Content-Type": "application/json" } }
            );
          }
        }
      } catch (geminiError) {
        console.error("Gemini API direct call failed, falling back:", geminiError);
      }
    }

    // 3. Fallback: High-fidelity Heuristic NLP response
    const fallbackResponse = getMockResponse(latestMessage, analyzed);
    return new Response(JSON.stringify(fallbackResponse), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });

  } catch (error) {
    console.error("Error in MindMesh API Chat:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
  }
}
