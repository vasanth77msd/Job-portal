import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { User, UserRole } from "@/types";
import api from "@/services/api";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
  updateProfile: (data: { skills?: string[], resumeUrl?: string }) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const isAuthenticated = !!user;

  useEffect(() => {
    if (user) {
      localStorage.setItem("user", JSON.stringify(user));
    } else {
      localStorage.removeItem("user");
    }
  }, [user]);

  const login = useCallback(async (email: string, password: string, _role: UserRole) => {
    const response = await api.post('/api/auth/login', { email, password });
    const { token, user } = response.data;
    localStorage.setItem("token", token);
    setUser(user);
  }, []);

  const signup = useCallback(async (name: string, email: string, password: string, role: UserRole) => {
    const response = await api.post('/api/auth/signup', { name, email, password, role });
    const { token, user } = response.data;
    localStorage.setItem("token", token);
    setUser(user);
  }, []);

  const updateProfile = useCallback(async (data: { skills?: string[], resumeUrl?: string }) => {
    const response = await api.put('/api/auth/profile', data);
    const { user } = response.data;
    setUser(user);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, updateProfile, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
