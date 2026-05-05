import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthUser, TreatmentPreference, User } from '../types/user';

const USERS: User[] = [
  { id: 1, username: 'admin', password: '123', role: 'admin', name: 'Administrador' },
  { id: 2, username: 'user', password: '123', role: 'user', name: 'Usuário Comum' },
];

const AUTH_KEY = '@taskflow:auth';
const TREATMENT_KEY = '@taskflow:treatment';

interface AuthContextData {
  user: AuthUser | null;
  isLoading: boolean;
  login: (username: string, password: string) => Promise<'admin' | 'user' | null>;
  logout: () => Promise<void>;
  updateTreatment: (pref: TreatmentPreference) => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    AsyncStorage.getItem(AUTH_KEY).then(async (raw) => {
      if (raw) {
        const saved = JSON.parse(raw) as AuthUser;
        const treatment = await AsyncStorage.getItem(TREATMENT_KEY);
        saved.treatmentPreference = (treatment as TreatmentPreference) ?? undefined;
        setUser(saved);
      }
      setIsLoading(false);
    });
  }, []);

  const login = async (username: string, password: string): Promise<'admin' | 'user' | null> => {
    const found = USERS.find((u) => u.username === username && u.password === password);
    if (!found) return null;
    const authUser: AuthUser = {
      id: found.id,
      username: found.username,
      role: found.role,
      name: found.name,
    };
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(authUser));
    setUser(authUser);
    return found.role;
  };

  const logout = async () => {
    await AsyncStorage.multiRemove([AUTH_KEY, TREATMENT_KEY]);
    setUser(null);
  };

  const updateTreatment = async (pref: TreatmentPreference) => {
    await AsyncStorage.setItem(TREATMENT_KEY, pref);
    setUser((prev) => (prev ? { ...prev, treatmentPreference: pref } : prev));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, updateTreatment }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextData {
  return useContext(AuthContext);
}
