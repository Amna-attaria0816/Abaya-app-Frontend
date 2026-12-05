import { createContext, useContext, useState } from "react";
import { api } from "../api.js";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("veloura_user"));
    } catch {
      return null;
    }
  });

  const save = (data) => {
    localStorage.setItem("veloura_token", data.token);
    localStorage.setItem("veloura_user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async (email, password) => save(await api("/auth/login", { method: "POST", body: { email, password } }));

  const register = async (form) => save(await api("/auth/register", { method: "POST", body: form }));

  const logout = () => {
    localStorage.removeItem("veloura_token");
    localStorage.removeItem("veloura_user");
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}
