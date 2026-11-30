import { useState } from "react";
import { AuthContext } from "./authContext";
import * as authService from "../services/authService";
import team from "../Data/team.json";
import { STORAGE_KEYS } from "../utils/constants";

// read the saved session safely
function getSavedSession() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.auth)); // { userId } or null
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }) {
  const [session, setSession] = useState(getSavedSession);

  // the logged-in person's profile (name, role, avatar)
  // TEMP: read from team.json; later this comes from Redux (teamSlice)
  const user = session
    ? team.find((m) => m.id === session.userId) || null
    : null;

  const login = async (email, password) => {
    const result = await authService.login(email, password); // throws if wrong
    setSession(result);
    localStorage.setItem(STORAGE_KEYS.auth, JSON.stringify(result));
  };

  const logout = () => {
    setSession(null);
    localStorage.removeItem(STORAGE_KEYS.auth);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
