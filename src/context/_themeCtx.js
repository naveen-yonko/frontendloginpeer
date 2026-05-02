import { createContext } from "react";

// Separate file so ThemeContext.jsx can export only the ThemeProvider component
// (required by react-refresh/only-export-components rule)
export const ThemeContext = createContext(null);
