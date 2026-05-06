export const WORKOUT_PLANS = {
  weight_loss: [
    { day: "MON", focus: "HIIT Cardio",    exercises: ["Jump Rope 3×3min", "Burpees 4×15", "Mountain Climbers 3×30", "Box Jumps 3×12"] },
    { day: "TUE", focus: "Upper Body",      exercises: ["Push-ups 4×15", "Dumbbell Rows 3×12", "Shoulder Press 3×10", "Tricep Dips 3×12"] },
    { day: "WED", focus: "Active Recovery", exercises: ["30min Walk", "Yoga Flow 20min", "Foam Rolling 15min"] },
    { day: "THU", focus: "Lower Body",      exercises: ["Squats 4×15", "Lunges 3×12", "Deadlifts 3×10", "Calf Raises 4×20"] },
    { day: "FRI", focus: "Core + Cardio",  exercises: ["Plank 3×60s", "Russian Twists 3×20", "Cycling 30min", "Ab Rollouts 3×10"] },
    { day: "SAT", focus: "Full Body",       exercises: ["Kettlebell Swings 4×15", "Pull-ups 3×8", "Jump Squats 3×15", "Push-ups 3×15"] },
    { day: "SUN", focus: "Rest",            exercises: ["Light Stretching", "Meditation 10min"] },
  ],
  muscle_gain: [
    { day: "MON", focus: "Chest & Triceps", exercises: ["Bench Press 4×8", "Incline DB Press 3×10", "Cable Flyes 3×12", "Skull Crushers 3×10"] },
    { day: "TUE", focus: "Back & Biceps",   exercises: ["Deadlifts 4×6", "Pull-ups 4×8", "Barbell Rows 3×10", "Hammer Curls 3×12"] },
    { day: "WED", focus: "Rest / Mobility", exercises: ["Foam Rolling", "Stretching 20min"] },
    { day: "THU", focus: "Shoulders",       exercises: ["OHP 4×8", "Lateral Raises 3×15", "Face Pulls 3×15", "Shrugs 3×12"] },
    { day: "FRI", focus: "Legs",            exercises: ["Squats 4×8", "Romanian DL 3×10", "Leg Press 3×12", "Leg Curls 3×12"] },
    { day: "SAT", focus: "Arms + Core",     exercises: ["Barbell Curls 4×10", "Tricep Pushdown 4×10", "Planks 3×60s", "Ab Wheel 3×10"] },
    { day: "SUN", focus: "Rest",            exercises: ["Active Recovery", "Sleep 8hrs"] },
  ],
};

// Keyword-based fallback responses (used when no Gemini key is present)
export const KEYWORD_RESPONSES = {
  bmi:      (bmi, cat, name) => `Hey ${name}! Your BMI is ${bmi} (${cat}). I recommend a moderate caloric deficit of 300–400 kcal/day combined with 4–5 cardio sessions per week. Focus on whole foods and lean protein to preserve muscle mass.`,
  diet:     (name) => `${name}, for your goal: 🥩 Protein: 1.8g/kg bodyweight · 🥑 Healthy fats: 25–30% of calories · 🥦 Complex carbs: pre/post workout only · 💧 Water: 3L/day minimum. Avoid processed sugars and late-night eating.`,
  workout:  ()     => `Your plan is optimised for your goal. Key tips: ✅ Keep rest 45–60s for fat loss · ✅ Add 5–10min LISS cardio post-workout · ✅ Progressive overload every 2 weeks · ✅ Track your lifts for plateaus.`,
  progress: (lost) => `You've lost ${lost}kg so far — excellent steady progress! 🎯 Keep consistency your #1 priority and you'll hit your goal soon.`,
};
