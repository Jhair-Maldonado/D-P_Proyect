import {
  Box,
  Grid,
  Typography,
  TextField,
  InputAdornment,
  IconButton,
  Fade,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import ProductCard from "../components/ProductCard";
import { useState } from "react";

export default function Productos() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const [search, setSearch] = useState("");

  const productos = [
    { id: 1, nombre: "Auriculares Bluetooth", precio: 120, img: "/assets/auriculares.png" },
    { id: 2, nombre: "Smartwatch", precio: 180, img: "/assets/reloj.png" },
    { id: 3, nombre: "Laptop Gaming", precio: 1500, img: "/assets/laptop.png" },
    { id: 4, nombre: "Teclado Mecánico", precio: 80, img: "/assets/teclado.png" },
    { id: 5, nombre: "Mouse Inalámbrico", precio: 40, img: "/assets/mouse.png" },
    { id: 6, nombre: "Monitor Full HD", precio: 550, img: "/assets/monitor.png" },
  ];

  const filteredProducts = productos.filter((p) =>
    p.nombre.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <Box sx={{ py: 6, px: { xs: 2, md: 6 }, minHeight: "80vh" }}>
      {/* Título */}
      <Fade in timeout={800}>
        <Box sx={{ textAlign: "center", mb: 5 }}>
          <Typography
            variant={isMobile ? "h5" : "h4"}
            fontWeight="bold"
            color="primary"
            gutterBottom
          >
            Productos disponibles
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
            Encuentra lo que buscas entre nuestros productos destacados
          </Typography>

          {/* Barra de búsqueda */}
          <Box sx={{ maxWidth: 400, mx: "auto" }}>
            <TextField
              fullWidth
              variant="outlined"
              placeholder="Buscar producto..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton color="primary">
                      <SearchIcon />
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
          </Box>
        </Box>
      </Fade>

      {/* Grilla de productos */}
      <Fade in timeout={1000}>
        <Grid container spacing={4} justifyContent="center">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <Grid item key={p.id} xs={12} sm={6} md={4} lg={3}>
                <ProductCard producto={p} />
              </Grid>
            ))
          ) : (
            <Typography
              variant="body1"
              color="text.secondary"
              align="center"
              sx={{ mt: 4 }}
            >
              No se encontraron productos.
            </Typography>
          )}
        </Grid>
      </Fade>
    </Box>
  );
}
