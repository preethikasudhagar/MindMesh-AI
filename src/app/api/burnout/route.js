export async function POST(req) {
  try {
    const { tasks, moodLogs, focusSessions } = await req.json();

    // Default heuristics if empty
    const taskCount = tasks ? tasks.length : 4;
    const incompleteTasks = tasks ? tasks.filter(t => !t.completed).length : 2;
    const highPriorityTasks = tasks ? tasks.filter(t => !t.completed && t.priority === "high").length : 1;
    
    const stressLogs = moodLogs ? moodLogs.map(l => l.stressScore) : [35, 60, 78, 20, 40];
    const avgStress = stressLogs.length > 0 ? (stressLogs.reduce((a, b) => a + b, 0) / stressLogs.length) : 46;

    const tiredLogs = moodLogs ? moodLogs.filter(l => l.mood === "Tired" || l.mood === "Burnout Risk").length : 1;
    const fatigueFactor = 1 + (tiredLogs * 0.12);

    // Calculate metrics
    const workloadMetric = (incompleteTasks * 6) + (highPriorityTasks * 9);
    const stressMetric = avgStress * fatigueFactor;

    let burnoutRisk = Math.round((workloadMetric * 0.35) + (stressMetric * 0.65));
    burnoutRisk = Math.min(100, Math.max(10, burnoutRisk));

    const healthScore = Math.max(100 - Math.round(burnoutRisk * 0.75), 10);

    const backendRecommendations = [];
    if (burnoutRisk > 70) {
      backendRecommendations.push("[BACKEND ALERT] High risk detected: Restrict daily focus sessions to under 90 minutes.");
      backendRecommendations.push("[BACKEND ALERT] Push deadlines for non-essential study elements by 3 working days.");
    } else {
      backendRecommendations.push("[BACKEND ALERT] Balanced states: Maintain standard active-work periods.");
    }

    return new Response(
      JSON.stringify({
        burnoutRisk,
        stressFactor: Math.round(avgStress),
        fatigueMultiplier: parseFloat(fatigueFactor.toFixed(2)),
        healthScore,
        backendRecommendations
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    );

  } catch (error) {
    console.error("Backend Burnout calculation error:", error);
    return new Response(JSON.stringify({ error: "Internal Server Error" }), { status: 500 });
  }
}
