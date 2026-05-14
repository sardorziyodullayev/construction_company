import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ColorScheme = 'dark' | 'light';

interface ThemeState {
  scheme: ColorScheme;
  toggle: () => void;
  set: (s: ColorScheme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      scheme: 'dark',
      toggle: () => set((s) => ({ scheme: s.scheme === 'dark' ? 'light' : 'dark' })),
      set: (scheme) => set({ scheme }),
    }),
    { name: 'qasr-theme' }
  )
);
