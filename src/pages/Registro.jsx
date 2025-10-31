import { Typography, TextField, Button, Box, Grid, Paper, Link } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

export default function Registro() {
  const handleSubmit = (event) => {
    event.preventDefault();
    // Lógica para registrar usuario
    alert("Usuario registrado (simulado)");
  };

  return (
    <Box sx={{ maxWidth: 600, mx: "auto", mt: 4 }}>
      <Typography variant="h4" gutterBottom align="center">
        Registrarse
      </Typography>
      <Paper sx={{ p: 3 }}>
        <form onSubmit={handleSubmit}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Nombre"
                name="nombre"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="Apellido"
                name="apellido"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Correo electrónico"
                name="email"
                type="email"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Contraseña"
                name="password"
                type="password"
                variant="outlined"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Confirmar contraseña"
                name="confirmPassword"
                type="password"
                variant="outlined"
              />
            </Grid>
          </Grid>
          <Box sx={{ mt: 3 }}>
            <Button type="submit" fullWidth variant="contained" color="primary">
              Registrarse
            </Button>
          </Box>
          <Box sx={{ mt: 2, textAlign: "center" }}>
            <Typography variant="body2">
              ¿Ya tienes cuenta?{" "}
              <Link component={RouterLink} to="/login">
                Inicia sesión
              </Link>
            </Typography>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}
