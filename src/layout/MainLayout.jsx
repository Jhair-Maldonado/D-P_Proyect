import { Box, Container } from "@mui/material";
import Header from "../components/Header";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        bgcolor: "background.default",
      }}
    >
      {/* 🔹 Encabezado */}
      <Header />

      {/* 🔹 Contenedor principal */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,          // empuja el footer hacia abajo
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          py: { xs: 3, md: 4 },
        }}
      >
        <Container maxWidth="lg">{children}</Container>
      </Box>

      {/* 🔹 Footer siempre al final */}
      <Footer />
    </Box>
  );
}
