import { Box, Typography, Container, Grid, Link, Divider } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: "primary.main",
        color: "white",
        py: { xs: 4, sm: 6 },
        mt: "auto",
        width: "100%",
      }}
    >
      <Container maxWidth="lg">
        <Grid container spacing={4} justifyContent="center">
          {/* Columna 1 */}
          <Grid item xs={12} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
              SupraLine
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Tu experiencia de compra más rápida y confiable.
            </Typography>
          </Grid>

          {/* Columna 2 */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
              Enlaces
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }}>
              <Link href="/productos" color="inherit" underline="hover" variant="body2">
                Productos
              </Link>
              <Link href="/soporte" color="inherit" underline="hover" variant="body2">
                Soporte
              </Link>
              <Link href="/registro" color="inherit" underline="hover" variant="body2">
                Registro
              </Link>
            </Box>
          </Grid>

          {/* Columna 3 */}
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold" }}>
              Contacto
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              soporte@supraline.com
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              +51 123 456 789
            </Typography>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3, borderColor: "rgba(255,255,255,0.2)" }} />

        <Box sx={{ textAlign: "center" }}>
          <Typography variant="body2" sx={{ opacity: 0.8 }}>
            © {new Date().getFullYear()} SupraLine. Todos los derechos reservados.
          </Typography>
        </Box>
      </Container>
    </Box>
  );
}