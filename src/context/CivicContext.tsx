import React, { createContext, useContext, useState } from 'react';
import { INITIAL_ISSUES, type CivicIssue } from '../data/mockCivicData';
import type { IssueStatus } from '../components/AuroraUI';

export type UserRole = 'citizen' | 'authority' | 'officer' | 'admin';

export interface AuthUser {
  name: string;
  email: string;
  role: UserRole;
  ward: string;
}

interface CivicContextType {
  user: AuthUser | null;
  login: (user: AuthUser) => void;
  logout: () => void;
  issues: CivicIssue[];
  addIssue: (issue: CivicIssue) => void;
  updateIssueStatus: (id: string, status: IssueStatus, notes?: string) => void;
  upvoteIssue: (id: string) => void;
}

const CivicContext = createContext<CivicContextType | undefined>(undefined);

export const CivicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);

  const [issues, setIssues] = useState<CivicIssue[]>(INITIAL_ISSUES);

  const login = (newUser: AuthUser) => setUser(newUser);
  const logout = () => setUser(null);

  const addIssue = (issue: CivicIssue) => {
    setIssues((prev) => [issue, ...prev]);
  };

  const updateIssueStatus = (id: string, status: IssueStatus, notes?: string) => {
    setIssues((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const stepLabel =
          status === 'in_progress'
            ? 'Authority Dispatched Field Crew'
            : status === 'field_completed'
            ? 'Field Officer Marked Complete (Awaiting Citizen Verification)'
            : status === 'verified_resolved'
            ? 'Citizen Verified Resolution'
            : 'Status Updated';
        return {
          ...item,
          status,
          resolutionNotes: notes ?? item.resolutionNotes,
          timeline: [...item.timeline, { label: stepLabel, time: 'Just now', done: true }],
        };
      })
    );
  };

  const upvoteIssue = (id: string) => {
    setIssues((prev) =>
      prev.map((item) => (item.id === id ? { ...item, upvotes: item.upvotes + 1 } : item))
    );
  };

  return (
    <CivicContext.Provider value={{ user, login, logout, issues, addIssue, updateIssueStatus, upvoteIssue }}>
      {children}
    </CivicContext.Provider>
  );
};

export const useCivic = () => {
  const ctx = useContext(CivicContext);
  if (!ctx) throw new Error('useCivic must be used within CivicProvider');
  return ctx;
};
