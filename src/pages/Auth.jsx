import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Fade,
  ToggleButton,
  ToggleButtonGroup,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Lock, PersonAdd } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

export default function Auth() {
  const theme = useTheme();
  const navigate = useNavigate();

  const [mode, setMode] = useState("login");
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleModeChange = (_, newMode) => {
    if (newMode !== null) setMode(newMode);
  };

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (mode === "login") {
      if (formData.email && formData.password) {
        alert(`✅ Inicio de sesión exitoso: ${formData.email}`);
        navigate("/");
      } else {
        alert("⚠️ Por favor completa todos los campos");
      }
    } else {
      if (!formData.nombre || !formData.email || !formData.password) {
        alert("⚠️ Completa todos los campos antes de continuar");
        return;
      }
      if (formData.password !== formData.confirmPassword) {
        alert("❌ Las contraseñas no coinciden");
        return;
      }
      alert(`🎉 Registro exitoso para: ${formData.nombre}`);
      setMode("login");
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

        {/* Contenedor principal */}
        <Paper
          elevation={10}
          sx={{
            position: "relative",
            zIndex: 1,
            p: { xs: 4, sm: 6 },
            width: { xs: "90%", sm: 420 },
            borderRadius: 3,
            textAlign: "center",
            backdropFilter: "blur(10px)",
            bgcolor:
              theme.palette.mode === "dark"
                ? "rgba(30,30,30,0.9)"
                : "rgba(255,255,255,0.9)",
            boxShadow:
              theme.palette.mode === "dark"
                ? "0 8px 24px rgba(255,255,255,0.05)"
                : "0 8px 24px rgba(0,0,0,0.15)",
            transition: "all 0.4s ease",
          }}
        >
          {/* Selector de modo */}
          <ToggleButtonGroup
            color="primary"
            value={mode}
            exclusive
            onChange={handleModeChange}
            sx={{
              mb: 4,
              width: "100%",
              "& .MuiToggleButton-root": {
                flex: 1,
                borderRadius: "12px !important",
                py: 1,
                fontWeight: "bold",
                textTransform: "none",
              },
            }}
          >
            <ToggleButton value="login">Iniciar Sesión</ToggleButton>
            <ToggleButton value="register">Registrarse</ToggleButton>
          </ToggleButtonGroup>

          {/* Icono y título */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              mb: 2,
            }}
          >
            {mode === "login" ? (
              <Lock sx={{ fontSize: 40, color: "secondary.main", mr: 1 }} />
            ) : (
              <PersonAdd sx={{ fontSize: 40, color: "secondary.main", mr: 1 }} />
            )}
            <Typography variant="h5" fontWeight="bold" color="primary">
              {mode === "login"
                ? "Bienvenido de nuevo"
                : "Crea tu cuenta en SupraLine"}
            </Typography>
          </Box>

          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            {mode === "login"
              ? "Accede a tu cuenta para continuar comprando."
              : "Regístrate y comienza a disfrutar de nuestros servicios."}
          </Typography>

          {/* Formulario dinámico */}
          <Fade in timeout={500}>
            <Box
              component="form"
              onSubmit={handleSubmit}
              sx={{ display: "flex", flexDirection: "column", gap: 2 }}
            >
              {mode === "register" && (
                <TextField
                  label="Nombre completo"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  required
                />
              )}
              <TextField
                label="Correo electrónico"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                required
              />
              <TextField
                label="Contraseña"
                name="password"
                type="password"
                value={formData.password}
                onChange={handleChange}
                required
              />
              {mode === "register" && (
                <TextField
                  label="Confirmar contraseña"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  required
                />
              )}

              <Button
                type="submit"
                variant="contained"
                color="primary"
                fullWidth
                sx={{
                  mt: 2,
                  py: 1.2,
                  fontWeight: "bold",
                  borderRadius: 2,
                  boxShadow: 3,
                  "&:hover": { transform: "scale(1.03)" },
                  transition: "all 0.3s ease",
                }}
              >
                {mode === "login" ? "Ingresar" : "Registrarse"}
              </Button>

              {mode === "login" && (
                <Typography variant="body2" sx={{ mt: 2 }}>
                  ¿No tienes una cuenta?{" "}
                  <Button
                    onClick={() => setMode("register")}
                    color="secondary"
                    size="small"
                  >
                    Regístrate aquí
                  </Button>
                </Typography>
              )}
            </Box>
          </Fade>
        </Paper>
      </Box>
    </Fade>
  );
}
