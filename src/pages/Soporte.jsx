import {
  Box,
  Typography,
  Paper,
  Grid,
  TextField,
  Button,
  Fade,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Email,
  Phone,
  LocationOn,
  Send,
  ExpandMore,
  SupportAgent,
} from "@mui/icons-material";
import { useState } from "react";

export default function Soporte() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const [formData, setFormData] = useState({ nombre: "", email: "", mensaje: "" });

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Gracias ${formData.nombre}, tu mensaje ha sido enviado (simulado).`);
    setFormData({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <Box sx={{ bgcolor: "background.default" }}>
      {/* 🔹 SECCIÓN HERO */}
      <Box
        sx={{
          height: { xs: "45vh", md: "50vh" },
          backgroundImage: "url('/assets/support-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "white",
        }}
      >
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.6)",
          }}
        />
        <Fade in timeout={1000}>
          <Box
            sx={{
              textAlign: "center",
              zIndex: 1,
              px: 2,
              maxWidth: 700,
            }}
          >
            <Typography variant={isMobile ? "h4" : "h3"} fontWeight="bold">
              ¿Necesitas ayuda?
            </Typography>
            <Typography variant="h6" sx={{ mt: 2, color: "rgba(255,255,255,0.9)" }}>
              Nuestro equipo está disponible para asistirte 24/7.  
              Estamos aquí para ayudarte con tus compras y consultas.
            </Typography>
          </Box>
        </Fade>
      </Box>

      {/* 🔹 FORMULARIO Y CONTACTO */}
      <Box sx={{ py: { xs: 6, md: 10 }, px: 3, maxWidth: 1200, mx: "auto" }}>
        <Grid container spacing={6} alignItems="stretch">
          {/* Contacto */}
          <Grid item xs={12} md={5}>
            <Paper
              elevation={4}
              sx={{
                p: 4,
                height: "100%",
                borderRadius: 3,
                display: "flex",
                flexDirection: "column",
                justifyContent: "center",
                bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.50",
              }}
            >
              <Typography
                variant="h5"
                color="primary"
                fontWeight="bold"
                gutterBottom
                sx={{ mb: 3 }}
              >
                Contáctanos directamente
              </Typography>

              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Email sx={{ mr: 2, color: "secondary.main" }} />
                <Typography>soporte@supraline.com</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
                <Phone sx={{ mr: 2, color: "secondary.main" }} />
                <Typography>+51 123 456 789</Typography>
              </Box>
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <LocationOn sx={{ mr: 2, color: "secondary.main" }} />
                <Typography>Lima, Perú</Typography>
              </Box>

              <Box
                component="img"
                src="/assets/support-illustration.svg"
                alt="Soporte"
                sx={{
                  mt: 4,
                  borderRadius: 2,
                  width: "100%",
                  display: { xs: "none", md: "block" },
                }}
              />
            </Paper>
          </Grid>

          {/* Formulario */}
          <Grid item xs={12} md={7}>
            <Paper
              elevation={4}
              sx={{
                p: 4,
                borderRadius: 3,
                height: "100%",
                transition: "all 0.3s ease",
                "&:hover": { boxShadow: 8 },
              }}
            >
              <Typography variant="h5" color="primary" fontWeight="bold" gutterBottom>
                Envíanos un mensaje
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3 }}>
                Completa el formulario y te responderemos lo antes posible.
              </Typography>
              <Box
                component="form"
                onSubmit={handleSubmit}
                sx={{ display: "flex", flexDirection: "column", gap: 2 }}
              >
                <TextField
                  label="Nombre"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
                <TextField
                  label="Correo electrónico"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
                <TextField
                  label="Mensaje"
                  name="mensaje"
                  multiline
                  rows={4}
                  value={formData.mensaje}
                  onChange={handleChange}
                  required
                />
                <Button
                  type="submit"
                  variant="contained"
                  color="secondary"
                  endIcon={<Send />}
                  sx={{
                    mt: 2,
                    py: 1.2,
                    fontWeight: "bold",
                    borderRadius: 2,
                    "&:hover": { transform: "scale(1.03)" },
                    transition: "all 0.3s ease",
                  }}
                >
                  Enviar mensaje
                </Button>
              </Box>
            </Paper>
          </Grid>
        </Grid>
      </Box>

      {/* 🔹 SECCIÓN FAQ */}
      <Box
        sx={{
          py: { xs: 6, md: 10 },
          px: 3,
          bgcolor: theme.palette.mode === "dark" ? "grey.900" : "grey.100",
        }}
      >
        <Box sx={{ maxWidth: 800, mx: "auto" }}>
          <Typography
            variant="h4"
            align="center"
            fontWeight="bold"
            color="primary"
            gutterBottom
          >
            Preguntas Frecuentes
          </Typography>
          <Typography
            variant="body1"
            align="center"
            color="text.secondary"
            sx={{ mb: 4 }}
          >
            Antes de contactarnos, revisa si tu duda ya está respondida aquí 👇
          </Typography>

          {/* FAQ items */}
          {[
            {
              q: "¿Cuánto tarda el envío de mis productos?",
              a: "Normalmente entre 24 y 72 horas, dependiendo de tu ubicación.",
            },
            {
              q: "¿Puedo devolver un producto?",
              a: "Sí, dispones de 7 días hábiles para solicitar una devolución o cambio.",
            },
            {
              q: "¿Cómo puedo rastrear mi pedido?",
              a: "Puedes ingresar al panel de usuario y revisar la sección 'Mis pedidos'.",
            },
            {
              q: "¿Ofrecen atención personalizada?",
              a: "Sí, contamos con agentes disponibles 24/7 a través del chat y correo.",
            },
          ].map((item, i) => (
            <Accordion key={i} sx={{ mb: 2, borderRadius: 2 }}>
              <AccordionSummary expandIcon={<ExpandMore />}>
                <Typography fontWeight="bold" color="primary">
                  {item.q}
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography color="text.secondary">{item.a}</Typography>
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      </Box>
    </Box>
  );
}
