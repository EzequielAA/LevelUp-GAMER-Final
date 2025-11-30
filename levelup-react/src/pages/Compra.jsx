import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { getBoletasByUser } from "../services/boletaService";
import { getAllProducts } from "../services/productService";
import { addToCart } from "../services/cartService";

export default function Compra() {
  const navigate = useNavigate();
  const [boleta, setBoleta] = useState(null);
  const [recomendados, setRecomendados] = useState([]);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");
  const userEmail = localStorage.getItem("email");
  const isDuoc = userEmail && userEmail.endsWith("@duocuc.cl");

  useEffect(() => {
    if (!userId) {
      navigate("/login");
      return;
    }
    cargarDatosCompra();
  }, []);

  const cargarDatosCompra = async () => {
    try {
      // 1. Obtener todas las boletas del usuario
      const historial = await getBoletasByUser(userId);
      
      if (historial.length > 0) {
        // La última boleta es la que tiene el ID más alto (o la última del array)
        const ultimaBoleta = historial[historial.length - 1]; 
        setBoleta(ultimaBoleta);

        // 2. Buscar recomendaciones basadas en la categoría del primer producto comprado
        if (ultimaBoleta.detalles.length > 0) {
            const idCategoriaComprada = ultimaBoleta.detalles[0].producto.categoria.id;
            const todosLosProductos = await getAllProducts();

            // Filtramos: Misma categoría Y que no sea el mismo producto que ya compró
            const idsComprados = ultimaBoleta.detalles.map(d => d.producto.id);
            
            const sugerencias = todosLosProductos.filter(prod => 
                prod.categoria.id === idCategoriaComprada && !idsComprados.includes(prod.id)
            ).slice(0, 4); // Mostramos máximo 4 sugerencias

            setRecomendados(sugerencias);
        }
      }
    } catch (error) {
      console.error("Error cargando compra", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAgregar = (prod) => {
    addToCart(prod);
    alert("Agregado para tu próxima compra 🛒");
  };

  if (loading) return <div className="text-white text-center mt-5">Procesando tu pedido... 👾</div>;

  if (!boleta) return (
    <div className="text-white text-center mt-5">
        <h2>No encontramos tu compra reciente 😕</h2>
        <Link to="/" className="btn btn-accent mt-3">Volver a la tienda</Link>
    </div>
  );

  return (
    <div className="container mt-5 text-white mb-5">
      
      {/* ENCABEZADO DE ÉXITO */}
      <div className="text-center mb-5">
        <h1 className="mb-3">
          <i className="fas fa-check-circle text-success me-3"></i>
          <span className="gamer-title text-warning">¡GRACIAS POR TU COMPRA!</span>
        </h1>
        
        <div className="card bg-dark border-warning mx-auto p-3" style={{maxWidth: "600px"}}>
            <h4 className="text-info mb-0">
                <i className="fas fa-star me-2 text-warning"></i>
                ¡Has ganado <span className="fw-bold text-white" style={{fontSize: "1.5rem"}}>500 Puntos Level-Up!</span>
            </h4>
            <p className="mb-0 text-secondary mt-2">
                Estás cada vez más cerca del Nivel 6. ¡Sigue así! 🔥
            </p>
        </div>
      </div>

      <div className="row">
        {/* COLUMNA IZQUIERDA: DETALLE BOLETA */}
        <div className="col-lg-6">
            <div className="card bg-secondary text-white shadow-lg border-0">
                <div className="card-header bg-dark border-secondary">
                    <h4 className="mb-0">📜 Detalle de Boleta #{boleta.id}</h4>
                    <small className="text-muted">Fecha: {new Date(boleta.fecha).toLocaleString()}</small>
                </div>
                <div className="card-body p-0">
                    <table className="table table-dark table-striped mb-0">
                        <thead>
                            <tr>
                                <th>Producto</th>
                                <th className="text-center">Cant.</th>
                                <th className="text-end">Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            {boleta.detalles.map((detalle) => (
                                <tr key={detalle.id}>
                                    <td>
                                        <div className="d-flex align-items-center">
                                            <img 
                                                src={detalle.producto.imagenUrl || "https://via.placeholder.com/40"} 
                                                alt="mini" 
                                                className="rounded me-2"
                                                style={{width: "40px", height: "40px", objectFit: "cover"}}
                                            />
                                            {detalle.producto.nombre}
                                        </div>
                                    </td>
                                    <td className="text-center">{detalle.cantidad}</td>
                                    <td className="text-end fw-bold text-info">
                                        ${(detalle.precioUnitario * detalle.cantidad).toLocaleString("es-CL")}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td colSpan="2" className="text-end fw-bold fs-5">TOTAL PAGADO:</td>
                                <td className="text-end fw-bold fs-4 text-success">
                                    ${boleta.total.toLocaleString("es-CL")}
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
                {isDuoc && (
                    <div className="card-footer bg-success bg-opacity-25 text-center text-success fw-bold">
                        <i className="fas fa-check"></i> Descuento Duoc aplicado correctamente
                    </div>
                )}
            </div>
            
            <div className="text-center mt-4">
                <Link to="/" className="btn btn-outline-light px-5">
                    <i className="fas fa-arrow-left me-2"></i> Volver a la Tienda
                </Link>
            </div>
        </div>

        {/* COLUMNA DERECHA: RECOMENDACIONES */}
        <div className="col-lg-6 mt-4 mt-lg-0">
            <h4 className="text-warning mb-3">
                🎯 Completa tu Set-Up
                <span className="d-block fs-6 text-muted fw-normal">Productos similares que te podrían interesar:</span>
            </h4>

            <div className="row g-3">
                {recomendados.length === 0 ? (
                    <p className="text-muted">No hay más recomendaciones en esta categoría.</p>
                ) : (
                    recomendados.map((prod) => (
                        <div key={prod.id} className="col-md-6">
                            <div className="card bg-dark border-secondary h-100">
                                <img 
                                    src={prod.imagenUrl} 
                                    className="card-img-top" 
                                    alt={prod.nombre}
                                    style={{height: "120px", objectFit: "cover"}} 
                                />
                                <div className="card-body p-2 text-center">
                                    <h6 className="card-title text-truncate" style={{fontSize: "0.9rem"}}>{prod.nombre}</h6>
                                    <p className="card-text text-warning fw-bold mb-2">
                                        ${prod.precio.toLocaleString("es-CL")}
                                    </p>
                                    <button 
                                        className="btn btn-sm btn-primary w-100"
                                        onClick={() => handleAgregar(prod)}
                                    >
                                        Agregar
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
      </div>
    </div>
  );
}