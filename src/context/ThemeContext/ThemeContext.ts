import { createContext, type Dispatch, type SetStateAction } from 'react';

export type ThemeContextType = 'light' | 'dark';

interface ThemeContextValue {
  theme: ThemeContextType;
  setTheme: Dispatch<SetStateAction<ThemeContextType>>;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);
