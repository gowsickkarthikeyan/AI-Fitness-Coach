import { useState } from "react";
import "./styles/global.css";

import { useAuth } from "./context/AuthContext";
import Login       from "./auth/Login";
import Register    from "./auth/Register";
import Header      from "./components/Header";
import NavBar      from "./components/NavBar";
import Dashboard   from "./tabs/Dashboard";
import WorkoutPlan from "./tabs/WorkoutPlan";
import AIChat      from "./tabs/AIChat";
import Progress    from "./tabs/Progress";
import { WORKOUT_PLANS } from "./data/mockData";

function AppShell() {
  const { user } = useAuth();
  const [tab,          setTab]          = useState("dashboard");
  const [goal,         setGoal]         = useState(user?.goal ?? "weight_loss");
  const [progressData, setProgressData] = useState([
    { date: user?.joined ?? "Day 1", weight: user?.weight ?? 80 },
  ]);
  const [newWeight, setNewWeight] = useState("");

  const plan = WORKOUT_PLANS[goal];

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0f", color: "#f1f5f9", fontFamily: "'DM Sans', system-ui, sans-serif" }}>
      <Header goal={goal} setGoal={setGoal} />
      <NavBar tab={tab} setTab={setTab} />

      <main style={{ padding: "24px", maxWidth: 960, margin: "0 auto" }}>
        {tab === "dashboard" && <Dashboard plan={plan} goal={goal} setGoal={setGoal} />}
        {tab === "workout"   && <WorkoutPlan plan={plan} goal={goal} />}
        {tab === "chat"      && <AIChat progressData={progressData} />}
        {tab === "progress"  && (
          <Progress
            progressData={progressData}
            setProgressData={setProgressData}
            newWeight={newWeight}
            setNewWeight={setNewWeight}
          />
        )}
      </main>
    </div>
  );
}

export default function App() {
  const { user, loading } = useAuth();
  const [authView, setAuthView] = useState("login"); // "login" | "register"

  if (loading) {
    return (
      <div style={{ minHeight: "100vh", background: "#0a0a0f", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <span className="spinner" style={{ width: 32, height: 32 }}/>
      </div>
    );
  }

  if (!user) {
    return authView === "login"
      ? <Login    onSwitchToRegister={() => setAuthView("register")} />
      : <Register onSwitchToLogin={() => setAuthView("login")} />;
  }

  return <AppShell />;
}
