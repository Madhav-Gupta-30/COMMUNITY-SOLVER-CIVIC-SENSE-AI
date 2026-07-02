import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { MOCK_CITIZENS } from '../data/mockData';

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, role: 'citizen' | 'admin' | 'department', department?: string, name?: string) => void;
  logout: () => void;
  updateUserStats: (email: string, pointsDiff: number, trustDiff: number) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem('citizen_current_user');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return null;
  });

  const [usersList, setUsersList] = useState<User[]>(() => {
    try {
      const stored = localStorage.getItem('citizen_all_users');
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return MOCK_CITIZENS;
  });

  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('citizen_current_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('citizen_current_user');
      }
    } catch (e) {}
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('citizen_all_users', JSON.stringify(usersList));
    } catch (e) {}
  }, [usersList]);

  const login = (email: string, role: 'citizen' | 'admin' | 'department', department?: string, name?: string) => {
    let matchedUser = usersList.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
    
    if (!matchedUser) {
      // Create user if not exists
      matchedUser = {
        email: email.toLowerCase(),
        name: name || email.split('@')[0].replace('.', ' ').replace(/\b\w/g, c => c.toUpperCase()),
        role,
        department,
        points: 0,
        trustLevel: 1
      };
      setUsersList(prev => [...prev, matchedUser!]);
    }
    
    setCurrentUser(matchedUser);
  };

  const logout = () => {
    setCurrentUser(null);
  };

  const updateUserStats = (email: string, pointsDiff: number, trustDiff: number) => {
    setUsersList(prev => prev.map(u => {
      if (u.email.toLowerCase() === email.toLowerCase()) {
        const updated = {
          ...u,
          points: Math.max(0, u.points + pointsDiff),
          trustLevel: Math.max(1, u.trustLevel + trustDiff)
        };
        // If current logged-in user is updated, update them too
        if (currentUser && currentUser.email.toLowerCase() === email.toLowerCase()) {
          setCurrentUser(updated);
        }
        return updated;
      }
      return u;
    }));
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, updateUserStats }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
