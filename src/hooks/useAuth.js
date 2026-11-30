import { useContext } from "react";
import { AuthContext } from "../Context/authContext";

export function useAuth() {
  return useContext(AuthContext);
}
