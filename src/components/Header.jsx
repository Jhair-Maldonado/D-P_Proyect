import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Badge,
  IconButton,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  useScrollTrigger,
  useMediaQuery,
} from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { Brightness4, Brightness7 } from "@mui/icons-material";
import { useState } from "react";
import { useCart } from "../hooks/useCart";
import { useTheme } from "@mui/material/styles";
import useThemeMode from "../hooks/useThemeMode";

export default function Header() {
  const { cart } = useCart();
  const cartItemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { mode, toggleTheme } = useThemeMode();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const location = useLocation();

  const trigger = useScrollTrigger({ disableHysteresis: true, threshold: 20 });
  const toggleDrawer = (open) => () => setDrawerOpen(open);

  // 🔹 Navegación actualizada (usa /auth en lugar de /login y /registro)
  const navItems = [
    { label: "Productos", path: "/productos" },
    { label: "Soporte", path: "/soporte" },
    { label: "Cuenta", path: "/auth" },
  ];

  return (
    <>
      <AppBar
        position="sticky"
        color="primary"
        elevation={trigger ? 4 : 0}
        sx={{
          transition: "all 0.3s ease",
          py: { xs: 0.5, md: 0 },
        }}
      >
        <Toolbar
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            px: { xs: 2, sm: 4, md: 8 },
          }}
        >
          {/* 🔹 Logo */}
          <Typography
            variant="h6"
            component={Link}
            to="/"
            color="inherit"
            sx={{
              textDecoration: "none",
              fontWeight: "bold",
              letterSpacing: "0.5px",
              "&:hover": { color: "secondary.main" },
            }}
          >
            SupraLine
          </Typography>

          {/* 🔹 Menú escritorio */}
          {!isMobile && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
              {navItems.map((item) => (
                <Button
                  key={item.path}
                  color="inherit"
                  component={Link}
                  to={item.path}
                  sx={{
                    fontWeight: 500,
                    borderBottom:
                      location.pathname === item.path
                        ? "2px solid #fff"
                        : "2px solid transparent",
                    "&:hover": {
                      color: "secondary.main",
                      borderBottom: "2px solid currentColor",
                    },
                    transition: "all 0.2s ease",
                  }}
                >
                  {item.label}
                </Button>
              ))}

              {/* 🔹 Tema claro/oscuro */}
              <IconButton color="inherit" onClick={toggleTheme}>
                {mode === "light" ? <Brightness4 /> : <Brightness7 />}
              </IconButton>

              {/* 🔹 Carrito */}
              <IconButton color="inherit" component={Link} to="/carrito">
                <Badge badgeContent={cartItemCount} color="secondary">
                  <ShoppingCartIcon />
                </Badge>
              </IconButton>
            </Box>
          )}

          {/* 🔹 Menú móvil */}
          {isMobile && (
            <IconButton color="inherit" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </AppBar>

      {/* 🔹 Drawer móvil */}
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        PaperProps={{
          sx: {
            width: "75%",
            bgcolor: "background.paper",
            color: "text.primary",
          },
        }}
      >
        <Box sx={{ display: "flex", justifyContent: "flex-end", p: 2 }}>
          <IconButton onClick={toggleDrawer(false)}>
            <CloseIcon />
          </IconButton>
        </Box>

        <List>
          {navItems.map((item) => (
            <ListItem key={item.path} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                onClick={toggleDrawer(false)}
                selected={location.pathname === item.path}
              >
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: location.pathname === item.path ? "bold" : "normal",
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}

          {/* Cambiar tema */}
          <ListItem disablePadding>
            <ListItemButton onClick={toggleTheme}>
              <ListItemText
                primary={
                  mode === "light"
                    ? "Activar modo oscuro 🌙"
                    : "Activar modo claro ☀️"
                }
              />
            </ListItemButton>
          </ListItem>

          {/* Carrito */}
          <ListItem disablePadding>
            <ListItemButton
              component={Link}
              to="/carrito"
              onClick={toggleDrawer(false)}
            >
              <Badge
                badgeContent={cartItemCount}
                color="secondary"
                sx={{ mr: 2 }}
              >
                <ShoppingCartIcon />
              </Badge>
              <ListItemText primary="Carrito" />
            </ListItemButton>
          </ListItem>
        </List>
      </Drawer>
    </>
  );
}
