import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AuthContext } from "./authContext";
import * as authService from "../services/authService";
import teamData from "../Data/team.json";
import { fetchTeam, selectTeam } from "../store/teamSlice";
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
  const dispatch = useDispatch();
  const team = useSelector(selectTeam);
  const [session, setSession] = useState(getSavedSession);

  // load the team so the profile is the latest one (e.g. after editing it in Settings)
  useEffect(() => {
    if (session) dispatch(fetchTeam());
  }, [session, dispatch]);

  // the logged-in person's profile: from Redux once loaded, from team.json until then
  const user = session
    ? team.find((m) => m.id === session.userId) ||
      teamData.find((m) => m.id === session.userId) ||
      null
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
