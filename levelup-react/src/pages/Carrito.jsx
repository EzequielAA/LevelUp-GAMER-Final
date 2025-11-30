import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { getCart, removeFromCart, addToCart, clearCart } from "../services/cartService";
import { crearBoleta } from "../services/boletaService";

export default function Carrito() {
  const [carrito, setCarrito] = useState([]);
  const [total, setTotal] = useState(0);
  const [totalConDescuento, setTotalConDescuento] = useState(0);
  
  const navigate = useNavigate();
  
  // LEEMOS EL CORREO GUARDADO
  const userEmail = localStorage.getItem("email");
  const isDuoc = userEmail && userEmail.toLowerCase().includes("@duocuc.cl");

  // 👇 ESTO SALDRÁ EN LA CONSOLA (F12) PARA QUE VEAS SI FUNCIONA
  console.log("Correo actual:", userEmail, "| ¿Es Duoc?:", isDuoc);

  useEffect(() => {
    cargarCarrito();
  }, []);

  const cargarCarrito = () => {
    const items = getCart();
    setCarrito(items);
    calcularTotales(items);
  };

  const calcularTotales = (items) => {
    const sumaNormal = items.reduce((acc, item) => acc + (item.precio * item.cantidad), 0);
    setTotal(sumaNormal);

    if (isDuoc) {
        const sumaDescuento = items.reduce((acc, item) => {
            const precioDesc = Math.round(item.precio * 0.7);
            return acc + (precioDesc * item.cantidad);
        }, 0);
        setTotalConDescuento(sumaDescuento);
    } else {
        setTotalConDescuento(sumaNormal);
    }
  };

  const incrementar = (producto) => {
    if (producto.cantidad < producto.stock) {
        addToCart(producto);
        cargarCarrito();
    } else {
        alert(`⚠️ Stock máximo alcanzado (${producto.stock} unidades)`);
    }
  };

  const decrementar = (producto) => {
    let items = getCart();
    const itemEncontrado = items.find(i => i.id === producto.id);

    if (itemEncontrado.cantidad > 1) {
        itemEncontrado.cantidad -= 1;
        localStorage.setItem("cart", JSON.stringify(items));
        cargarCarrito();
    } else {
        if(window.confirm("¿Eliminar producto del carrito?")) {
            handleEliminar(producto.id);
        }
    }
  };

  const handleEliminar = (id) => {
    const nuevoCarrito = removeFromCart(id);
    setCarrito(nuevoCarrito);
    calcularTotales(nuevoCarrito);
  };

  const handleFinalizarCompra = async () => {
    const token = localStorage.getItem("token");
    const usuarioId = localStorage.getItem("userId");

    if (!token || !usuarioId) {
      alert("Debes iniciar sesión para comprar 🔒");
      navigate("/login");
      return;
    }

    try {
      await crearBoleta(usuarioId, carrito);
      alert("¡Compra realizada con éxito! 🎉");
      clearCart();
      navigate("/compra"); 
    } catch (error) {
      console.error(error);
      alert("Hubo un error al procesar tu compra.");
    }
  };

  if (carrito.length === 0) {
    return (
        <div className="container mt-5 text-center text-white">
            <h2>🛒 Tu Carrito está vacío</h2>
            <Link to="/" className="btn btn-accent mt-3">Ir a la Tienda</Link>
        </div>
    )
  }

  return (
    <div className="container mt-5 text-white mb-5">
      <h2 className="text-center mb-4 gamer-title">🛒 MI CARRITO</h2>
      
      {/* 🟢 SI ES DUOC: MUESTRA BANNER */}
      {isDuoc && (
        <div className="alert alert-success text-center fw-bold border-2 border-success shadow-lg">
            <i className="fas fa-gift me-2"></i> 
            ¡BENEFICIO DUOC ACTIVO! Tienes un 30% de descuento.
        </div>
      )}

      <div className="table-responsive neon-border rounded">
        <table className="table table-dark table-hover align-middle text-center mb-0">
          <thead>
            <tr className="table-active">
              <th>Producto</th>
              <th>Detalle</th>
              <th>Precio Unit.</th>
              <th style={{width: "140px"}}>Cantidad</th>
              <th>Subtotal</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {carrito.map((item) => (
                <tr key={item.id}>
                <td>
                    <img
                    src={item.imagenUrl || "https://via.placeholder.com/80"}
                    alt={item.nombre}
                    className="rounded shadow-sm"
                    style={{ width: "70px", height: "70px", objectFit: "cover" }}
                    />
                </td>
                <td className="text-start">
                    <div className="fw-bold text-info">{item.nombre}</div>
                    <small className="text-muted">Stock: {item.stock}</small>
                </td>
                <td>
                    {/* 🟢 SI ES DUOC: PRECIO VERDE Y TACHADO */}
                    {isDuoc ? (
                        <>
                            <span className="text-decoration-line-through text-secondary d-block small">
                                ${item.precio.toLocaleString("es-CL")}
                            </span>
                            <span className="text-success fw-bold">
                                ${Math.round(item.precio * 0.7).toLocaleString("es-CL")}
                            </span>
                        </>
                    ) : (
                        /* ⚪ SI NO: PRECIO NORMAL */
                        <span className="fw-bold">${item.precio.toLocaleString("es-CL")}</span>
                    )}
                </td>
                
                <td>
                    <div className="input-group input-group-sm justify-content-center">
                        <button className="btn btn-outline-light" onClick={() => decrementar(item)}>-</button>
                        <span className="input-group-text bg-secondary text-white px-3 fw-bold">
                            {item.cantidad}
                        </span>
                        <button className="btn btn-outline-light" onClick={() => incrementar(item)} disabled={item.cantidad >= item.stock}>+</button>
                    </div>
                </td>

                <td className="fw-bold fs-5">
                    <span className={isDuoc ? "text-success" : "text-white"}>
                        $ {((isDuoc ? Math.round(item.precio * 0.7) : item.precio) * item.cantidad).toLocaleString("es-CL")}
                    </span>
                </td>
                
                <td>
                    <button className="btn btn-outline-danger btn-sm" onClick={() => handleEliminar(item.id)}>
                    <i className="fas fa-trash-alt"></i>
                    </button>
                </td>
                </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="row mt-4 align-items-center">
        <div className="col-md-6 text-start">
            <Link to="/" className="btn btn-outline-light px-4">
                <i className="fas fa-arrow-left me-2"></i> Seguir Comprando
            </Link>
        </div>
        
        <div className="col-md-6 text-end">
            <div className="bg-dark p-3 rounded border border-secondary d-inline-block text-end" style={{minWidth: "300px"}}>
                {isDuoc ? (
                    <>
                        <h6 className="text-muted text-decoration-line-through mb-1">
                            Precio Normal: ${total.toLocaleString("es-CL")}
                        </h6>
                        <h5 className="text-warning mb-2">
                            Ahorras: ${(total - totalConDescuento).toLocaleString("es-CL")}
                        </h5>
                        <hr className="border-secondary my-2"/>
                        <h2 className="text-success fw-bold m-0">
                            TOTAL: ${totalConDescuento.toLocaleString("es-CL")}
                        </h2>
                    </>
                ) : (
                    <h2 className="fw-bold text-white m-0">
                        TOTAL: ${total.toLocaleString("es-CL")}
                    </h2>
                )}
            </div>
            
            <div className="mt-3">
                <button 
                    onClick={handleFinalizarCompra} 
                    className="btn btn-success btn-lg px-5 fw-bold shadow-lg"
                >
                    PAGAR AHORA <i className="fas fa-credit-card ms-2"></i>
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}