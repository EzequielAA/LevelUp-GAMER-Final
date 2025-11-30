import React, { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { logout, getCurrentUserRole } from "../services/authService";

export default function Navbar() {
  const navigate = useNavigate();
  const [busqueda, setBusqueda] = useState("");

  const role = getCurrentUserRole();
  const isLoggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    navigate(`/?search=${busqueda}`);
  };

  const irACategoria = (id) => {
    navigate(`/?category=${id}`);
  };

  // 📋 LISTA DE CATEGORÍAS (Debe coincidir con tu Base de Datos)
  const categorias = [
    { id: 1, nombre: "Juegos de Mesa" },
    { id: 2, nombre: "Accesorios" },
    { id: 3, nombre: "Consolas" },
    { id: 4, nombre: "Computadores Gamers" },
    { id: 5, nombre: "Sillas Gamers" },
    { id: 6, nombre: "Mouse" },
    { id: 7, nombre: "Mousepad" },
    { id: 8, nombre: "Poleras Personalizadas" },
    { id: 9, nombre: "Polerones Gamers" },
  ];

  return (
    <nav className="navbar navbar-expand-lg">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">Level-Up! Gamer</Link>

        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">
            <li className="nav-item"><Link className="nav-link active" to="/">Tienda</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/eventos">Eventos</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/noticias">Noticias</Link></li>

            {role === "ADMIN" && (
              <li className="nav-item"><Link className="nav-link text-warning fw-bold" to="/admin">🛠 Panel Admin</Link></li>
            )}

            {isLoggedIn && (
              <li className="nav-item"><Link className="nav-link" to="/perfil">Perfil</Link></li>
            )}
            
            <li className="nav-item"><a className="nav-link" href="#footer">Contacto</a></li>
          </ul>

          <div className="d-flex align-items-center">
            
            {/* BUSCADOR */}
            <form className="d-flex me-3" role="search" onSubmit={handleSearch}>
                <input
                    className="form-control me-2"
                    type="search"
                    placeholder="Buscar..."
                    value={busqueda}
                    onChange={(e) => setBusqueda(e.target.value)}
                />
                <button className="btn btn-accent" type="submit"><i className="fas fa-search"></i></button>
            </form>

            {/* 📂 MENÚ CATÁLOGO COMPLETO */}
            <div className="dropdown me-3">
              <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown">
                Catálogo
              </button>
              <ul className="dropdown-menu dropdown-menu-dark"> {/* Estilo oscuro para combinar */}
                
                {/* Generamos la lista automáticamente */}
                {categorias.map((cat) => (
                    <li key={cat.id}>
                        <button className="dropdown-item" onClick={() => irACategoria(cat.id)}>
                            {cat.nombre}
                        </button>
                    </li>
                ))}

                <li><hr className="dropdown-divider" /></li>
                <li><button className="dropdown-item text-warning" onClick={() => navigate("/")}>Ver Todo</button></li>
              </ul>
            </div>

            {/* BOTONES DE SESIÓN */}
            {isLoggedIn ? (
                <button className="btn btn-outline-danger me-3" onClick={handleLogout}>Salir</button>
            ) : (
                <Link className="btn btn-outline-light me-3" to="/login">Entrar</Link>
            )}

            <Link to="/carrito" className="carrito-icon text-white fs-4">
              <i className="fas fa-shopping-cart"></i>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}