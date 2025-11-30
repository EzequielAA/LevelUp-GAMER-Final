import React from "react";
import { Navigate, Outlet } from "react-router-dom";
import { getCurrentUserRole } from "../services/authService"; // Usamos tu servicio

export default function ProtectedRoute({ allowedRoles }) {
  const role = getCurrentUserRole(); // Obtiene "ADMIN" o "CLIENTE" del localStorage

  // 1. Si no hay rol (no está logueado), mandar al Login
  if (!role) {
    return <Navigate to="/login" replace />;
  }

  // 2. Si hay rol, pero no está en la lista de permitidos, mandar al Home
  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/" replace />;
  }

  // 3. Si cumple todo, dejar pasar (Outlet muestra la página solicitada)
  return <Outlet />;
}