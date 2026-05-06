import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

// ── Helpers ───────────────────────────────────────────────────────────────────
const USERS_KEY   = "afc_users";
const SESSION_KEY = "afc_session";

function getUsers() {
  try { return JSON.parse(localStorage.getItem(USERS_KEY)) || {}; }
  catch { return {}; }
}
function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}
function getSession() {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY)); }
  catch { return null; }
}

// ── Provider ─────────────────────────────────────────────────────────────────
export function AuthProvider({ children }) {
  const [user,    setUser]    = useState(null);   // currently logged-in user object
  const [loading, setLoading] = useState(true);

  // Rehydrate session on mount
  useEffect(() => {
    const session = getSession();
    if (session) {
      const users = getUsers();
      if (users[session.username]) setUser(users[session.username]);
    }
    setLoading(false);
  }, []);

  // ── register ────────────────────────────────────────────────────────────────
  function register(formData) {
    const users = getUsers();
    if (users[formData.username]) return { ok: false, error: "Username already taken." };

    const newUser = {
      username:  formData.username,
      password:  formData.password,           // plain-text — fine for local demo
      name:      formData.name,
      age:       Number(formData.age),
      height:    Number(formData.height),
      weight:    Number(formData.weight),
      goal:      formData.goal,
      geminiKey: formData.geminiKey || "",
      joined:    new Date().toISOString().slice(0, 10),
    };
    users[formData.username] = newUser;
    saveUsers(users);

    // Auto-login after register
    localStorage.setItem(SESSION_KEY, JSON.stringify({ username: newUser.username }));
    setUser(newUser);
    return { ok: true };
  }

  // ── login ───────────────────────────────────────────────────────────────────
  function login(username, password) {
    const users = getUsers();
    const u = users[username];
    if (!u)              return { ok: false, error: "User not found." };
    if (u.password !== password) return { ok: false, error: "Incorrect password." };
    localStorage.setItem(SESSION_KEY, JSON.stringify({ username }));
    setUser(u);
    return { ok: true };
  }

  // ── logout ──────────────────────────────────────────────────────────────────
  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  // ── updateUser (e.g. save new weight log) ───────────────────────────────────
  function updateUser(patch) {
    const users = getUsers();
    const updated = { ...users[user.username], ...patch };
    users[user.username] = updated;
    saveUsers(users);
    setUser(updated);
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() { return useContext(AuthContext); }
