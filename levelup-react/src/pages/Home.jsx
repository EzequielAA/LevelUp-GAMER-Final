import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom"; 
import { getAllProducts } from "../services/productService";
import { addToCart } from "../services/cartService";

export default function Home() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const searchTerm = searchParams.get("search");
  const categoryId = searchParams.get("category");

  const userEmail = localStorage.getItem("email");
  const role = localStorage.getItem("role");
  const isDuoc = userEmail && userEmail.endsWith("@duocuc.cl");

  useEffect(() => {
    const fetchProductos = async () => {
      try {
        const data = await getAllProducts();
        setProductos(data);
      } catch (error) {
        console.error("Falló la carga", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProductos();
  }, []);

  const handleAgregarAlCarrito = (e, producto) => {
    e.stopPropagation(); 
    addToCart(producto);
    alert(`✅ ¡${producto.nombre} agregado al carrito!`);
  };

  const formatearPrecio = (precio) => precio.toLocaleString("es-CL");
  const calcularDescuento = (precio) => Math.round(precio * 0.7).toLocaleString("es-CL");

  const productosFiltrados = productos.filter((prod) => {
    if (categoryId && prod.categoria && prod.categoria.id !== parseInt(categoryId)) return false;
    if (searchTerm && !prod.nombre.toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="container text-center mt-5 text-white">
      <h1 className="mb-3 gamer-title" style={{ textShadow: "0 0 10px #bc13fe" }}>
        Level-Up! Gamer Store
      </h1>

      {(searchTerm || categoryId) && (
        <div className="alert alert-info d-inline-block">
            Mostrando resultados para: <strong>{searchTerm || "Categoría seleccionada"}</strong>
            <button className="btn btn-sm btn-close ms-2" onClick={() => navigate("/")}></button>
        </div>
      )}

      <p className="mb-4 mt-2">
        {isDuoc ? (
          <span className="text-success fw-bold fs-5">👋 ¡Hola estudiante Duoc! Precios especiales activos.</span>
        ) : (
          <span>Encuentra todo para tu setup. <br/><span className="text-warning">⚡ Regístrate para obtener beneficios exclusivos.</span></span>
        )}
      </p>

      <div className="productos d-flex flex-wrap justify-content-center gap-4">
        {loading ? (
          <h3 className="text-info">Cargando... 👾</h3>
        ) : productosFiltrados.length === 0 ? (
          <div className="mt-5">
            <h3 className="text-muted">No se encontraron productos. 🚫</h3>
            <button className="btn btn-outline-light mt-3" onClick={() => navigate("/")}>Ver todo</button>
          </div>
        ) : (
          productosFiltrados.map((prod) => (
            <div
              key={prod.id}
              className="card bg-dark text-white m-2"
              style={{ 
                width: "19rem", 
                border: isDuoc ? "2px solid #00ff00" : "2px solid #00d2ff", 
                boxShadow: isDuoc ? "0 0 15px #00ff00" : "0 0 15px #00d2ff",
                transition: "transform 0.3s",
                cursor: role === "ADMIN" ? "pointer" : "default"
              }}
              onClick={() => {
                if (role === "ADMIN") {
                    if(window.confirm(`¿Editar "${prod.nombre}"? 🛠`)) navigate(`/admin/editar/${prod.id}`);
                } else {
                    navigate(`/producto/${prod.id}`);
                }
              }}
              title={role === "ADMIN" ? "Clic para editar" : "Clic para ver detalles"}
            >
              <img
                src={prod.imagenUrl || "https://via.placeholder.com/300x200?text=Sin+Imagen"}
                className="card-img-top"
                alt={prod.nombre}
                style={{ height: "200px", objectFit: "cover" }}
              />
              
              <div className="card-body d-flex flex-column">
                <h5 className="card-title text-truncate fw-bold mb-1">{prod.nombre}</h5>
                
                {/* ⭐ CALIFICACIÓN VISUAL */}
                <div className="mb-2 text-warning small">
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star"></i>
                    <i className="fas fa-star-half-alt"></i>
                    <span className="ms-1 text-muted">(4.5)</span>
                </div>

                <p className="card-text text-secondary text-truncate" style={{ fontSize: "0.9rem" }}>
                    {prod.descripcion}
                </p>
                
                <div className="precios bg-secondary bg-opacity-25 p-2 rounded mb-2">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-muted small">Normal:</span>
                    <span className="text-danger text-decoration-line-through fw-bold">
                      ${formatearPrecio(prod.precio)}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mt-1">
                    <span className="text-white small">Oferta Duoc:</span>
                    <span className="text-success fw-bold fs-4">
                      ${calcularDescuento(prod.precio)}
                    </span>
                  </div>
                  {!isDuoc && (
                    <div className="mt-2 pt-2 border-top border-secondary text-center">
                        <small className="text-warning fw-bold" style={{fontSize: "0.75rem"}}>
                            ⚠ SOLO DISPONIBLE CON CORREO @duocuc.cl
                        </small>
                    </div>
                  )}
                </div>

                <div className="mb-3 d-flex justify-content-between align-items-center px-2">
                    <span className="text-white small">Disponibles:</span>
                    {prod.stock > 0 ? (
                        <span className="badge bg-info text-dark">{prod.stock} unid.</span>
                    ) : (
                        <span className="badge bg-danger">AGOTADO</span>
                    )}
                </div>

                {isDuoc && (
                  <div className="alert alert-success py-1 px-2 mb-3 small fw-bold">
                    <i className="fas fa-check-circle me-1"></i> DESCUENTO ACTIVADO
                  </div>
                )}
                
                <button 
                    className={`btn w-100 fw-bold ${prod.stock > 0 ? 'btn-primary' : 'btn-secondary'}`}
                    style={prod.stock > 0 ? { background: "linear-gradient(90deg, #00d2ff, #3a7bd5)", border: "none" } : {}}
                    disabled={prod.stock === 0}
                    onClick={(e) => handleAgregarAlCarrito(e, prod)}
                >
                    {prod.stock > 0 ? <><i className="fas fa-cart-plus me-2"></i> AGREGAR</> : "SIN STOCK"}
                </button>

              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}