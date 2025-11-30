import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Componentes globales
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute"; // 👈 IMPORTANTE

// Páginas
import Home from "./pages/Home";
import Eventos from "./pages/Eventos";
import Noticias from "./pages/Noticias";
import Registro from "./pages/Registro";
import Login from "./pages/Login";
import Perfil from "./pages/Perfil";
import Calificacion from "./pages/Calificacion";
import Info from "./pages/Info";
import Carrito from "./pages/Carrito";
import Compra from "./pages/Compra";
import AdminProductos from "./pages/AdminProductos";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        {/* RUTAS PÚBLICAS (Todos pueden entrar) */}
        <Route path="/" element={<Home />} />
        <Route path="/eventos" element={<Eventos />} />
        <Route path="/noticias" element={<Noticias />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/login" element={<Login />} />
        <Route path="/info" element={<Info />} />
        <Route path="/producto/:id" element={<Calificacion />} />

        {/* 🔒 RUTAS PROTEGIDAS PARA CUALQUIER USUARIO LOGUEADO (ADMIN o CLIENTE) */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN", "CLIENTE"]} />}>
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/carrito" element={<Carrito />} />
            <Route path="/compra" element={<Compra />} />
        </Route>

        

        {/* 🔒🔒 RUTAS SOLO PARA ADMIN (Super protegidas) */}
        <Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
            <Route path="/admin" element={<AdminProductos />} />
            <Route path="/admin/editar/:id" element={<AdminProductos />} /> 
        </Route>

      </Routes>
      <Footer />
    </Router>
  );
}