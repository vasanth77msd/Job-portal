import React, { createContext, useContext, useState, useCallback, useEffect } from "react";
import type { User, UserRole } from "@/types";
import { mockCandidateUser, mockRecruiterUser } from "@/data/mock";

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<void>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<void>;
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

  const login = useCallback(async (_email: string, _password: string, role: UserRole) => {
    // Mock login — replace with real API call
    const mockUser = role === "candidate" ? mockCandidateUser : mockRecruiterUser;
    localStorage.setItem("token", "mock-jwt-token");
    setUser(mockUser);
  }, []);

  const signup = useCallback(async (name: string, email: string, _password: string, role: UserRole) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      email,
      name,
      role,
      skills: [],
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("token", "mock-jwt-token");
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
