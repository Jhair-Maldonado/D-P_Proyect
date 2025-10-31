import {
  Box,
  Typography,
  Paper,
  TextField,
  Button,
  Link,
  FormControlLabel,
  Checkbox,
  Fade,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Lock } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const theme = useTheme();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ ...formData, [name]: type === "checkbox" ? checked : value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // 🔹 Simulación de inicio de sesión
    if (formData.email && formData.password) {
      alert(`Bienvenido, ${formData.email}`);
      navigate("/"); // Redirigir al home o dashboard
    } else {
      alert("Por favor, completa todos los campos.");
    }
  };

  return (
    <Fade in timeout={800}>
      <Box
        sx={{
          minHeight: "90vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundImage: "url('/assets/login-bg.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
        }}
      >
        {/* Overlay oscuro */}
        <Box
          sx={{
            position: "absolute",
            inset: 0,
            bgcolor: "rgba(0,0,0,0.5)",
            zIndex: 0,
          }}
        />

        {/* Contenido centrado */}
        <Paper
          elevation={6}
          sx={{
            position: "relative",
            zIndex: 1,
            p: { xs: 4, sm: 6 },
            width: { xs: "90%", sm: 400 },
            borderRadius: 3,
            textAlign: "center",
            backdropFilter: "blur(8px)",
            bgcolor:
              theme.palette.mode === "dark"
                ? "rgba(30,30,30,0.9)"
                : "rgba(255,255,255,0.85)",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Lock
              sx={{
                fontSize: 40,
                color: "secondary.main",
                mr: 1,
              }}
            />
            <Typography variant="h5" fontWeight="bold" color="primary">
              Iniciar Sesión
            </Typography>
          </Box>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mb: 3 }}
          >
            Ingresa tus credenciales para acceder a tu cuenta.
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: "flex", flexDirection: "column", gap: 2 }}
          >
            <TextField
              label="Correo electrónico"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              fullWidth
              required
            />
            <TextField
              label="Contraseña"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              fullWidth
              required
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.remember}
                  onChange={handleChange}
                  name="remember"
                  color="primary"
                />
              }
              label="Recordar sesión"
            />

            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{
                mt: 1,
                py: 1.2,
                fontWeight: "bold",
                borderRadius: 2,
                boxShadow: 3,
                "&:hover": { transform: "scale(1.03)" },
                transition: "all 0.3s ease",
              }}
            >
              Ingresar
            </Button>

            <Typography variant="body2" sx={{ mt: 2 }}>
              ¿No tienes una cuenta?{" "}
              <Link href="/registro" underline="hover" color="secondary.main">
                Regístrate aquí
              </Link>
            </Typography>
          </Box>
        </Paper>
      </Box>
    </Fade>
  );
}
