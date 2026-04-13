import { createContext, useContext, useState } from "react";
import {
  loginUser as loginApi,
  registerUser as registerApi,
  logoutUser as logoutApi,
} from "../api.js";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem("erp_token");
    const profile = localStorage.getItem("erp_user");
    if (token && profile) {
      return { token, ...JSON.parse(profile) };
    }
    return null;
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const login = async (form) => {
    setLoading(true);
    setError(null);
    try {
      const data = await loginApi(form);
      localStorage.setItem("erp_token", data.token);
      localStorage.setItem("erp_user", JSON.stringify(data.user));
      setUser({ token: data.token, ...data.user });
      return data;
    } catch (err) {
      setError(err.message || "Login failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const register = async (form) => {
    setLoading(true);
    setError(null);
    try {
      return await registerApi(form);
    } catch (err) {
      setError(err.message || "Registration failed");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = async () => {
    setLoading(true);
    setError(null);
    try {
      await logoutApi();
    } catch (err) {
      console.warn("Logout failed", err);
    } finally {
      localStorage.removeItem("erp_token");
      localStorage.removeItem("erp_user");
      setUser(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
