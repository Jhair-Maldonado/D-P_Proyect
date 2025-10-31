import { Routes, Route, Navigate } from "react-router-dom";
import Home from "../pages/Home";
import Productos from "../pages/Productos";
import DetalleProducto from "../pages/DetalleProducto";
import Carrito from "../pages/Carrito";
import Checkout from "../pages/Checkout";
import Perfil from "../pages/Perfil";
import Soporte from "../pages/Soporte";
import Auth from "../pages/Auth"; // 👈 Importamos el nuevo Auth unificado

export default function AppRouter() {
  return (
    <Routes>
      {/* Páginas principales */}
      <Route path="/" element={<Home />} />
      <Route path="/productos" element={<Productos />} />
      <Route path="/producto/:id" element={<DetalleProducto />} />
      <Route path="/carrito" element={<Carrito />} />
      <Route path="/checkout" element={<Checkout />} />
      <Route path="/perfil" element={<Perfil />} />
      <Route path="/soporte" element={<Soporte />} />

      {/* 🔹 Nueva vista unificada de autenticación */}
      <Route path="/auth" element={<Auth />} />

      {/* 🔁 Rutas anteriores redirigen a /auth */}
      <Route path="/login" element={<Navigate to="/auth" replace />} />
      <Route path="/registro" element={<Navigate to="/auth" replace />} />

      {/* Página no encontrada (opcional) */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
