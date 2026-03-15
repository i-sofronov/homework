import {useContext, useState} from "react";
import {ThemeContext} from './ThemeContext.ts'

export const useTheme = () => {
    const context = useContext(ThemeContext);

    if(!context){
        throw new Error("Can't get theme context")
    }

    return context
}