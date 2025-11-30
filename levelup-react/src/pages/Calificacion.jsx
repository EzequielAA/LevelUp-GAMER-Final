import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/productService";
import { addToCart } from "../services/cartService";

export default function Calificacion() {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  
  // Datos simulados iniciales
  const [comentarios, setComentarios] = useState([
    { user: "Marcela Mena", texto: "Excelente calidad!", stars: 5 },
    { user: "Francisco Olate", texto: "Esperaba más textura.", stars: 4 },
    { user: "Nicolas Caro", texto: "Cumple su función.", stars: 3 },
  ]);

  const [nuevoComentario, setNuevoComentario] = useState("");
  const [rating, setRating] = useState(0); // Estrellas seleccionadas
  const [hover, setHover] = useState(0);   // Efecto visual al pasar mouse
  
  const userEmail = localStorage.getItem("email");
  const isDuoc = userEmail && userEmail.endsWith("@duocuc.cl");
  const role = localStorage.getItem("role");

  // Calcular promedio dinámico
  const promedio = (comentarios.reduce((acc, c) => acc + c.stars, 0) / comentarios.length).toFixed(1);

  useEffect(() => {
    const fetchProducto = async () => {
      try {
        const data = await getProductById(id);
        setProducto(data);
      } catch (error) {
        console.error("Error al cargar producto", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducto();
  }, [id]);

  const handleAgregar = () => {
    addToCart(producto);
    alert("✅ Producto agregado al carrito");
  };

  const handleEnviarComentario = (e) => {
    e.preventDefault();
    if (!nuevoComentario.trim() || rating === 0) {
        alert("Por favor escribe un comentario y selecciona una calificación.");
        return;
    }

    const comentarioObj = {
        user: userEmail || "Anónimo",
        texto: nuevoComentario,
        stars: rating,
        isAdmin: role === "ADMIN"
    };

    setComentarios([...comentarios, comentarioObj]);
    setNuevoComentario("");
    setRating(0);
  };

  if (loading) return <h2 className="text-white text-center mt-5">Cargando...</h2>;
  if (!producto) return <h2 className="text-white text-center mt-5">Producto no encontrado 🚫</h2>;

  const precioFinal = isDuoc ? Math.round(producto.precio * 0.7) : producto.precio;

  return (
    <div className="container mt-5 text-white mb-5">
      <button className="btn btn-outline-light mb-4" onClick={() => navigate("/")}>
        ⬅ Volver a la Tienda
      </button>

      <div className="row">
        {/* IMAGEN */}
        <div className="col-md-5">
          <div className="card bg-dark border-secondary shadow-lg">
            <img
              src={producto.imagenUrl || "https://via.placeholder.com/400"}
              className="card-img-top"
              alt={producto.nombre}
              style={{height: "400px", objectFit: "cover"}}
            />
          </div>
        </div>

        {/* DETALLE */}
        <div className="col-md-7">
          <div className="card bg-dark p-4 border-0 text-white">
            <h2 className="card-title fw-bold text-info">{producto.nombre}</h2>
            
            {/* Calificación Promedio */}
            <div className="mb-2">
                <span className="text-warning fs-5 me-2">
                    <i className="fas fa-star"></i> {promedio}
                </span>
                <span className="text-muted small">({comentarios.length} valoraciones)</span>
            </div>

            <p className="lead text-secondary">{producto.descripcion}</p>
            
            <div className="my-3">
              {isDuoc ? (
                <>
                    <span className="text-decoration-line-through text-muted me-3 fs-5">
                        ${producto.precio.toLocaleString("es-CL")}
                    </span>
                    <span className="text-success fw-bold fs-2">
                        ${precioFinal.toLocaleString("es-CL")}
                    </span>
                    <div className="badge bg-success ms-2">30% OFF DUOC</div>
                </>
              ) : (
                <span className="text-warning fw-bold fs-2">
                    ${producto.precio.toLocaleString("es-CL")}
                </span>
              )}
            </div>

            <div className="mb-3">
                <span className="badge bg-secondary me-2">{producto.categoria ? producto.categoria.nombre : "General"}</span>
                {producto.stock > 0 ? (
                    <span className="badge bg-info">Stock: {producto.stock}</span>
                ) : (
                    <span className="badge bg-danger">AGOTADO</span>
                )}
            </div>

            <button
              className="btn btn-primary btn-lg mt-3 fw-bold"
              style={{ background: "linear-gradient(90deg, #00d2ff, #3a7bd5)", border: "none" }}
              onClick={handleAgregar}
              disabled={producto.stock === 0}
            >
              {producto.stock > 0 ? "🛒 AGREGAR AL CARRITO" : "🚫 SIN STOCK"}
            </button>
          </div>
        </div>
      </div>

      {/* SECCIÓN DE COMENTARIOS */}
      <div className="mt-5 row justify-content-center">
        <div className="col-md-8">
            <h3 className="border-bottom pb-2 mb-4">💬 Opiniones de la Comunidad</h3>
            
            {/* LISTA DE COMENTARIOS */}
            <div className="d-flex flex-column gap-3 mb-5">
                {comentarios.map((c, index) => (
                    <div key={index} className={`card p-3 text-white ${c.isAdmin ? "bg-secondary border-warning" : "bg-dark border-secondary"}`}>
                        <div className="d-flex justify-content-between">
                            <strong>
                                {c.user} 
                                {c.isAdmin && <span className="badge bg-warning text-dark ms-2">ADMIN</span>}
                            </strong>
                            <div className="text-warning">
                                {/* Dibuja las estrellas según la calificación del comentario */}
                                {[...Array(5)].map((_, i) => (
                                    <i key={i} className={i < c.stars ? "fas fa-star" : "far fa-star"}></i>
                                ))}
                            </div>
                        </div>
                        <p className="mt-2 mb-0">{c.texto}</p>
                    </div>
                ))}
            </div>

            {/* FORMULARIO DE COMENTARIO */}
            {userEmail ? (
                <div className="card bg-black text-white p-4 border border-secondary shadow">
                    <h5 className="mb-3">Deja tu valoración</h5>
                    <form onSubmit={handleEnviarComentario}>
                        
                        {/* SELECTOR DE ESTRELLAS INTERACTIVO */}
                        <div className="mb-3">
                            <label className="form-label d-block text-info">Calificación:</label>
                            <div className="fs-3">
                                {[...Array(5)].map((_, index) => {
                                    const ratingValue = index + 1;
                                    return (
                                        <i 
                                            key={index}
                                            className={`fas fa-star ${ratingValue <= (hover || rating) ? "text-warning" : "text-secondary"}`}
                                            style={{ cursor: "pointer", marginRight: "5px" }}
                                            onClick={() => setRating(ratingValue)}
                                            onMouseEnter={() => setHover(ratingValue)}
                                            onMouseLeave={() => setHover(0)}
                                        ></i>
                                    );
                                })}
                                <span className="ms-2 fs-6 text-muted">{rating > 0 ? `${rating}/5` : "Selecciona"}</span>
                            </div>
                        </div>

                        <div className="mb-3">
                            <label className="form-label text-muted">Comentando como: <strong>{userEmail}</strong></label>
                            <textarea
                                className="form-control bg-dark text-white border-secondary"
                                rows="3"
                                placeholder="Escribe aquí tu reseña..."
                                value={nuevoComentario}
                                onChange={(e) => setNuevoComentario(e.target.value)}
                                required
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-accent w-100 fw-bold">Publicar Opinión</button>
                    </form>
                </div>
            ) : (
                <div className="alert alert-info text-center">
                    Debes <span className="fw-bold" style={{cursor: "pointer", textDecoration: "underline"}} onClick={() => navigate("/login")}>iniciar sesión</span> para dejar un comentario.
                </div>
            )}
        </div>
      </div>
    </div>
  );
}