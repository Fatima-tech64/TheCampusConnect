import React, { createContext, useContext, useState, ReactNode } from 'react';

export type UserType = 'user' | 'admin' | 'head';

interface User {
  id: string;
  name: string;
  email: string;
  type: UserType;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string, userType: UserType) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock users for demo
const mockUsers = {
  user: { id: '1', name: 'Student User', email: 'student@mhssce.ac.in', type: 'user' as UserType },
  admin: { id: '2', name: 'Admin User', email: 'admin@mhssce.ac.in', type: 'admin' as UserType },
  head: { id: '3', name: 'Department Head', email: 'head@mhssce.ac.in', type: 'head' as UserType },
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string, userType: UserType): Promise<boolean> => {
    // Mock authentication
    if (password === 'password123') {
      setUser(mockUsers[userType]);
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
  };

  const isAuthenticated = !!user;

  return (
    <AuthContext.Provider value={{ user, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
