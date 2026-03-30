import {useEffect, useState} from 'react';
import type { ReactNode } from 'react';
import {ThemeContext} from "./ThemeContext.ts";
import type {Theme} from "./ThemeContext.ts";

export const ThemeProvider = ({ children }:  {children: ReactNode}) => {
    const [theme, setTheme] = useState<Theme>('light');

    const toggleTheme = () => {
        setTheme((prev: Theme) => prev === 'light' ? 'dark' : 'light')
    }

    useEffect(() => {
        document.body.classList.remove('light', 'dark');
        document.body.classList.add(theme);
    }, [theme])

    return (
        <ThemeContext.Provider value = {{ theme, toggleTheme }}>
            { children }
        </ThemeContext.Provider>
    );
}