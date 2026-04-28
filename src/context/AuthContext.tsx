import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  tokens: number;
  subscriptionPlan?: string;
}

interface AuthContextType {
  user: User | null;
  login: (provider: string) => void;
  logout: () => void;
  updatePhone: (phone: string) => void;
  deductToken: () => boolean;
  addTokens: (amount: number, planId?: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Load from local storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('scentation_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (user) {
      localStorage.setItem('scentation_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('scentation_user');
    }
  }, [user]);

  const login = (provider: string) => {
    // Mock SSO login
    const mockUser: User = {
      id: 'usr_' + Math.random().toString(36).substr(2, 9),
      name: 'John Doe',
      email: 'john.doe@example.com',
      tokens: 0,
    };
    setUser(mockUser);
  };

  const logout = () => setUser(null);

  const updatePhone = (phone: string) => {
    setUser((prev) => prev ? { ...prev, phone } : null);
  };

  const deductToken = () => {
    if (user && user.tokens > 0) {
      setUser({ ...user, tokens: user.tokens - 1 });
      return true;
    }
    return false;
  };

  const addTokens = (amount: number, planId?: string) => {
    if (user) {
      setUser({
        ...user,
        tokens: user.tokens + amount,
        subscriptionPlan: planId || user.subscriptionPlan,
      });
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, updatePhone, deductToken, addTokens }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
