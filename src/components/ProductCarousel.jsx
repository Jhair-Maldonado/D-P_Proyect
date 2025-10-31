import { useState, useEffect } from "react";
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { ChevronLeft, ChevronRight } from "@mui/icons-material";

const productos = [
  { id: 1, nombre: "Auriculares Bluetooth", precio: 120, img: "/assets/auriculares.png" },
  { id: 2, nombre: "Smartwatch", precio: 180, img: "/assets/reloj.png" },
  { id: 3, nombre: "Laptop Gaming", precio: 1500, img: "/assets/laptop.png" },
  { id: 4, nombre: "Teclado Mecánico", precio: 80, img: "/assets/teclado.png" },
  { id: 5, nombre: "Mouse Inalámbrico", precio: 40, img: "/assets/mouse.png" },
];

export default function ProductCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const isTablet = useMediaQuery(theme.breakpoints.between("sm", "md"));

  // 🔄 Autoplay cada 4 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % productos.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  // 🎯 Lógica para mostrar productos visibles según tamaño de pantalla
  const visibleCount = isMobile ? 1 : isTablet ? 2 : 3;
  const visibleProducts = Array.from({ length: visibleCount }).map(
    (_, i) => productos[(currentIndex + i) % productos.length]
  );

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + productos.length) % productos.length);
  };
  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % productos.length);
  };

  return (
    <Box
      sx={{
        position: "relative",
        width: "100%",
        maxWidth: 1300,
        mx: "auto",
        py: { xs: 4, md: 6 },
        px: 2,
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        fontWeight="bold"
        color="primary"
        sx={{
          mb: 3,
          fontSize: { xs: "1.8rem", sm: "2.2rem", md: "2.5rem" },
        }}
      >
        Productos Destacados
      </Typography>

      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* 🔹 Botón Izquierdo */}
        <IconButton
          onClick={handlePrev}
          sx={{
            position: "absolute",
            left: { xs: 0, sm: -20 },
            zIndex: 2,
            bgcolor: "white",
            "&:hover": { bgcolor: "grey.100" },
          }}
        >
          <ChevronLeft />
        </IconButton>

        {/* 🔹 Tarjetas del carrusel */}
        <Box
          sx={{
            display: "flex",
            gap: { xs: 2, sm: 3 },
            justifyContent: "center",
            flexWrap: "nowrap",
            overflow: "hidden",
            width: "100%",
          }}
        >
          {visibleProducts.map((producto, index) => (
            <Card
              key={producto.id}
              sx={{
                minWidth: { xs: 260, sm: 280, md: 320 },
                flex: "0 0 auto",
                transition: "transform 0.5s, opacity 0.5s",
                transform: index === 0 ? "scale(1)" : "scale(0.95)",
                opacity: index === 0 ? 1 : 0.8,
                borderRadius: 3,
                boxShadow: 4,
                "&:hover": { transform: "scale(1.02)", boxShadow: 6 },
              }}
            >
              <CardMedia
                component="img"
                height="200"
                image={producto.img}
                alt={producto.nombre}
                sx={{
                  objectFit: "contain",
                  bgcolor: "grey.100",
                  p: 2,
                }}
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography variant="h6" fontWeight="bold" color="text.primary">
                  {producto.nombre}
                </Typography>
                <Typography color="secondary" fontWeight="bold">
                  S/. {producto.precio}
                </Typography>
              </CardContent>
              <CardActions sx={{ justifyContent: "center", pb: 2 }}>
                <Button variant="contained" size="small" color="primary">
                  Ver Detalles
                </Button>
              </CardActions>
            </Card>
          ))}
        </Box>

        {/* 🔹 Botón Derecho */}
        <IconButton
          onClick={handleNext}
          sx={{
            position: "absolute",
            right: { xs: 0, sm: -20 },
            zIndex: 2,
            bgcolor: "white",
            "&:hover": { bgcolor: "grey.100" },
          }}
        >
          <ChevronRight />
        </IconButton>
      </Box>
    </Box>
  );
}
