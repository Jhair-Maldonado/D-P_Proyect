import { useParams } from "react-router-dom";
import { Typography, Card, CardMedia, CardContent, Button, Box } from "@mui/material";

export default function DetalleProducto() {
  const { id } = useParams();

  // Simulación de datos del producto (en una app real, se obtendría de una API)
  const producto = {
    id: id,
    nombre: "Producto de ejemplo",
    precio: 100,
    descripcion: "Descripción detallada del producto.",
    img: "/assets/producto.png",
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <Card>
        <CardMedia component="img" height="300" image={producto.img} alt={producto.nombre} />
        <CardContent>
          <Typography variant="h4" gutterBottom>
            {producto.nombre}
          </Typography>
          <Typography variant="h5" color="primary" gutterBottom>
            S/. {producto.precio}
          </Typography>
          <Typography variant="body1" paragraph>
            {producto.descripcion}
          </Typography>
          <Button variant="contained" color="primary" size="large">
            Agregar al carrito
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
