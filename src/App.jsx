import { BrowserRouter } from "react-router-dom";
import { Box } from "@mui/material";
import AppRouter from "./router/AppRouter";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";
import { CartProvider } from "./context/CartContext.jsx";
import { AuthProvider } from "./context/AuthContext";
import ThemeModeProvider from "./context/ThemeContext";

export default function App() {
  return (
    <ThemeModeProvider>
      <AuthProvider>
        <CartProvider>
          <BrowserRouter>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
                bgcolor: "background.default",
              }}
            >
              <Header />
              <Box sx={{ flexGrow: 1 }}>
                <AppRouter />
              </Box>
              <Footer />
              <ChatWidget />
            </Box>
          </BrowserRouter>
        </CartProvider>
      </AuthProvider>
    </ThemeModeProvider>
  );
}
