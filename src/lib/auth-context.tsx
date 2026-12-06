'use client';

import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type UserInfo from '@/models/UserInfo';
import * as auth from './auth';

type AuthContextValue = {
  user: UserInfo | undefined;
  ready: boolean;
  refreshUser: () => void;
  loginCandidat: typeof auth.loginCandidat;
  loginScolarite: typeof auth.loginScolarite;
  loginProfessor: typeof auth.loginProfessor;
  logout: () => void;
  userLoggedInAndInGroup: (group: string) => boolean;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserInfo | undefined>(undefined);
  const [ready, setReady] = useState(false);

  const refreshUser = useCallback(() => {
    setUser(auth.getCurrentUser());
  }, []);

  useEffect(() => {
    setUser(auth.getCurrentUser());
    setReady(true);
  }, []);

  const loginCandidat = useCallback<typeof auth.loginCandidat>(async (email, password) => {
    const result = await auth.loginCandidat(email, password);
    setUser(auth.getCurrentUser());
    return result;
  }, []);

  const loginScolarite = useCallback<typeof auth.loginScolarite>(async (username, password) => {
    const result = await auth.loginScolarite(username, password);
    setUser(auth.getCurrentUser());
    return result;
  }, []);

  const loginProfessor = useCallback<typeof auth.loginProfessor>(async (idToken) => {
    const result = await auth.loginProfessor(idToken);
    setUser(auth.getCurrentUser());
    return result;
  }, []);

  const logout = useCallback(() => {
    setUser(undefined);
    auth.logout();
  }, []);

  const value = useMemo(
    () => ({
      user,
      ready,
      refreshUser,
      loginCandidat,
      loginScolarite,
      loginProfessor,
      logout,
      userLoggedInAndInGroup: auth.userLoggedInAndInGroup,
    }),
    [user, ready, refreshUser, loginCandidat, loginScolarite, loginProfessor, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
