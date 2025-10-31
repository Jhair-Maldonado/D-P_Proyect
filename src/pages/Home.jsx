import { Typography, Button, Stack, Container, Box, Grid, useTheme, useMediaQuery, Fade } from "@mui/material";
import { Link } from "react-router-dom";
import ProductCarousel from "../components/ProductCarousel";

export default function Home() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  return (
    <Box>
      {/* HERO SECTION */}
      <Box
        sx={{
          position: "relative",
          height: { xs: "70vh", md: "80vh" },
          backgroundImage: "url('/assets/hero-bg.jpg')", // ⚙️ usa una imagen en public/assets/
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
        }}
      >
        {/* Overlay oscuro para contraste */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.5)",
          }}
        />

        {/* Contenido centrado */}
        <Fade in timeout={1200}>
          <Stack
            spacing={3}
            alignItems="center"
            sx={{
              position: "relative",
              zIndex: 1,
              textAlign: "center",
              px: 2,
              maxWidth: "800px",
            }}
          >
            <Typography
              variant={isMobile ? "h4" : "h2"}
              fontWeight="bold"
              sx={{ lineHeight: 1.2 }}
            >
              Bienvenido a SupraLine
            </Typography>

            <Typography
              variant={isMobile ? "body1" : "h6"}
              sx={{
                color: "rgba(255,255,255,0.9)",
                maxWidth: "600px",
              }}
            >
              Tu experiencia de compra más rápida y confiable. Descubre productos de alta calidad con nosotros.
            </Typography>

            <Button
              variant="contained"
              color="secondary"
              component={Link}
              to="/productos"
              size={isMobile ? "medium" : "large"}
              sx={{
                mt: 2,
                px: 4,
                py: 1.2,
                fontWeight: "bold",
                borderRadius: 3,
                boxShadow: 3,
                "&:hover": { transform: "scale(1.05)" },
                transition: "all 0.3s ease",
              }}
            >
              Explorar productos
            </Button>
          </Stack>
        </Fade>
      </Box>

      {/* SECCIÓN PRODUCTOS DESTACADOS */}
      <Container maxWidth="lg" sx={{ mt: 10 }}>
        <Typography
          variant="h4"
          align="center"
          fontWeight="bold"
          color="primary"
          gutterBottom
        >
          Productos Destacados
        </Typography>
        <Typography
          variant="body1"
          align="center"
          color="text.secondary"
          sx={{ mb: 4 }}
        >
          Los favoritos de nuestros clientes
        </Typography>

        <Box sx={{ mt: 4 }}>
          <ProductCarousel />
        </Box>
      </Container>

      {/* SECCIÓN DE BENEFICIOS */}
<Box
  sx={{
    mt: 12,
    py: { xs: 6, md: 8 },
    px: 2,
    bgcolor: theme.palette.mode === "light" ? "grey.50" : "grey.900",
    color: theme.palette.text.primary,
    transition: "background-color 0.4s ease, color 0.4s ease",
  }}
>
  <Container maxWidth="lg">
    <Typography
      variant="h4"
      align="center"
      fontWeight="bold"
      color="primary"
      gutterBottom
      sx={{
        fontSize: { xs: "1.8rem", sm: "2rem", md: "2.4rem" },
      }}
    >
      ¿Por qué elegir SupraLine?
    </Typography>

    <Typography
      variant="body1"
      align="center"
      color="text.secondary"
      sx={{
        maxWidth: 600,
        mx: "auto",
        mb: 6,
        transition: "color 0.4s ease",
      }}
    >
      Te brindamos una experiencia de compra sin complicaciones, rápida y con soporte confiable.
    </Typography>

    {/* Layout adaptable */}
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 4,
      }}
    >
      {/* Fila superior */}
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          gap: 4,
          width: "100%",
          maxWidth: 800,
          justifyContent: "center",
        }}
      >
        {[ 
          { icon: "🚚", title: "Envío Rápido", desc: "Recibe tus productos en tiempo récord con nuestro servicio express." },
          { icon: "🛡️", title: "Calidad Garantizada", desc: "Todos nuestros productos pasan rigurosos controles de calidad." },
        ].map((item, i) => (
          <Box
            key={i}
            sx={{
              flex: 1,
              textAlign: "center",
              p: 3,
              maxWidth: { xs: 300, sm: 350 },
              bgcolor: theme.palette.background.paper,
              color: theme.palette.text.primary,
              borderRadius: 3,
              boxShadow: theme.palette.mode === "light" ? 2 : 4,
              transition: "all 0.3s ease",
              "&:hover": {
                transform: "translateY(-6px)",
                boxShadow: theme.palette.mode === "light" ? 5 : 8,
              },
            }}
          >
            <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
              {item.icon} {item.title}
            </Typography>
            <Typography color="text.secondary">{item.desc}</Typography>
          </Box>
        ))}
      </Box>

      {/* Bloque inferior */}
      <Box
        sx={{
          textAlign: "center",
          p: 3,
          maxWidth: 350,
          bgcolor: theme.palette.background.paper,
          color: theme.palette.text.primary,
          borderRadius: 3,
          boxShadow: theme.palette.mode === "light" ? 3 : 6,
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-6px)",
            boxShadow: theme.palette.mode === "light" ? 6 : 10,
          },
        }}
      >
        <Typography variant="h6" color="primary" fontWeight="bold" gutterBottom>
          💬 Soporte 24/7
        </Typography>
        <Typography color="text.secondary">
          Nuestro equipo está disponible las 24 horas para ayudarte en todo momento.
        </Typography>
      </Box>
    </Box>
  </Container>
</Box>
    </Box>
  );
}
