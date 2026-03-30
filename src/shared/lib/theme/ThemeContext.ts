import { createContext } from "react";

export type Theme = 'light' | 'dark';

interface ThemeContextInterface {
    theme: Theme,
    toggleTheme: () => void
}

export const ThemeContext = createContext<ThemeContextInterface | undefined>(undefined)