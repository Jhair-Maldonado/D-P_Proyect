import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#1e40af" },
    secondary: { main: "#3b82f6" },
    background: { default: "#f9fafb" },
    text: { primary: "#111827" },
  },
  typography: {
    fontFamily: "Roboto, Arial, sans-serif",
    h3: { fontWeight: 700 },
  },
});

export default theme;
