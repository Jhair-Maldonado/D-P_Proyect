import { Card, CardMedia, CardContent, Typography, CardActions, Button } from "@mui/material";
import { Link } from "react-router-dom";
import { useCart } from "../hooks/useCart";

export default function ProductCard({ producto }) {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(producto);
  };

  return (
    <Card sx={{ maxWidth: 345, mx: "auto", transition: "transform 0.2s", "&:hover": { transform: "scale(1.05)" } }}>
      <CardMedia component="img" height="200" image={producto.img} alt={producto.nombre} />
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {producto.nombre}
        </Typography>
        <Typography variant="h5" color="primary" fontWeight="bold">
          S/. {producto.precio}
        </Typography>
      </CardContent>
      <CardActions sx={{ justifyContent: "space-between" }}>
        <Button size="small" variant="outlined" color="primary" component={Link} to={`/producto/${producto.id}`}>
          Ver Detalles
        </Button>
        <Button size="small" variant="contained" color="secondary" onClick={handleAddToCart}>
          Agregar al carrito
        </Button>
      </CardActions>
    </Card>
  );
}
