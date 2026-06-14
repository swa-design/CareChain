import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import { Colors } from '@/constants/theme';

type ThemeMode = 'light' | 'dark';

interface AppState {
  theme: ThemeMode;
  colors: typeof Colors.light;
  language: string;
  isLoggedIn: boolean;
  user: any | null;
  isVoiceActive: boolean;
  isOnboarding: boolean;
}

interface AppContextType extends AppState {
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  setLanguage: (lang: string) => void;
  login: (user: any) => void;
  logout: () => void;
  setVoiceActive: (active: boolean) => void;
  completeOnboarding: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const colorScheme = useColorScheme();
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [language, setLanguageState] = useState('en');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<any | null>(null);
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isOnboarding, setIsOnboarding] = useState(true);

  useEffect(() => {
    setThemeState(colorScheme === 'dark' ? 'dark' : 'light');
  }, [colorScheme]);

  const colors = Colors[theme];

  const setTheme = (newTheme: ThemeMode) => {
    setThemeState(newTheme);
  };

  const toggleTheme = () => {
    setThemeState(prev => prev === 'light' ? 'dark' : 'light');
  };

  const setLanguage = (lang: string) => {
    setLanguageState(lang);
  };

  const login = (userData: any) => {
    setUser(userData);
    setIsLoggedIn(true);
    setIsOnboarding(false);
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
  };

  const setVoiceActive = (active: boolean) => {
    setIsVoiceActive(active);
  };

  const completeOnboarding = () => {
    setIsOnboarding(false);
  };

  const value: AppContextType = {
    theme,
    colors,
    language,
    isLoggedIn,
    user,
    isVoiceActive,
    isOnboarding,
    setTheme,
    toggleTheme,
    setLanguage,
    login,
    logout,
    setVoiceActive,
    completeOnboarding,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
