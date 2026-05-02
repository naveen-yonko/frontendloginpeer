import { useContext } from "react";
import { ThemeContext } from "./_themeCtx";

export function useTheme() {
  return useContext(ThemeContext);
}
