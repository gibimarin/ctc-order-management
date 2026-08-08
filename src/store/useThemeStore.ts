import { create } from 'zustand';

interface ThemeState {
  darkMode: boolean;
  toggleDarkMode: () => void;
  initTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set, get) => ({
  darkMode: false,
  toggleDarkMode: () => {
    const next = !get().darkMode;
    set({ darkMode: next });
    if (typeof window !== 'undefined') {
      window.localStorage.setItem('ctc-theme', next ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', next ? 'dark' : 'light');
    }
  },
  initTheme: () => {
    if (typeof window === 'undefined') return;
    const stored = window.localStorage.getItem('ctc-theme');
    const darkMode = stored ? stored === 'dark' : window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    set({ darkMode });
    document.documentElement.setAttribute('data-theme', darkMode ? 'dark' : 'light');
  },
}));
