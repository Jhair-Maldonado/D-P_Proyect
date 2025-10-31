import { useMemo, useState } from "react";
import { createTheme, ThemeProvider, CssBaseline } from "@mui/material";
import { ThemeModeContext } from "./themeContext";

export default function ThemeModeProvider({ children }) {
  const [mode, setMode] = useState(localStorage.getItem("themeMode") || "light");

  const toggleTheme = () => {
    const nextMode = mode === "light" ? "dark" : "light";
    setMode(nextMode);
    localStorage.setItem("themeMode", nextMode);
  };

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          ...(mode === "light"
            ? {
                primary: { main: "#1e40af" },
                secondary: { main: "#3b82f6" },
                background: { default: "#f9fafb", paper: "#ffffff" },
                text: { primary: "#111827", secondary: "#374151" },
              }
            : {
                primary: { main: "#3b82f6" },
                secondary: { main: "#60a5fa" },
                background: { default: "#111827", paper: "#1f2937" },
                text: { primary: "#f9fafb", secondary: "#d1d5db" },
              }),
        },
        typography: {
          fontFamily: "Roboto, Arial, sans-serif",
          h3: { fontWeight: 700 },
        },
      }),
    [mode]
  );

  return (
    <ThemeModeContext.Provider value={{ mode, toggleTheme }}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        {children}
      </ThemeProvider>
    </ThemeModeContext.Provider>
  );
}
