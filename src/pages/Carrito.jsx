import { Typography, List, ListItem, ListItemText, Button, Box, Divider } from "@mui/material";

export default function Carrito() {
  // Simulación de items en el carrito
  const items = [
    { id: 1, nombre: "Producto 1", precio: 50, cantidad: 2 },
    { id: 2, nombre: "Producto 2", precio: 30, cantidad: 1 },
  ];

  const total = items.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Carrito de compras
      </Typography>
      <List>
        {items.map((item) => (
          <ListItem key={item.id}>
            <ListItemText
              primary={item.nombre}
              secondary={`Cantidad: ${item.cantidad} - Precio unitario: S/. ${item.precio}`}
            />
            <Typography variant="body1">
              S/. {item.precio * item.cantidad}
            </Typography>
          </ListItem>
        ))}
      </List>
      <Divider sx={{ my: 2 }} />
      <Typography variant="h6" align="right">
        Total: S/. {total}
      </Typography>
      <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}>
        <Button variant="outlined">Continuar comprando</Button>
        <Button variant="contained" color="primary">
          Proceder al checkout
        </Button>
      </Box>
    </Box>
  );
}
