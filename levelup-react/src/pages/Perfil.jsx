import React, { useEffect, useState } from "react";
import { getUserProfile, updateUserProfile } from "../services/authService";
import { getBoletasByUser } from "../services/boletaService";

export default function Perfil() {
  // Inicializamos boletas como un arreglo vacío []
  const [usuario, setUsuario] = useState({ nombre: "", email: "", password: "" });
  const [boletas, setBoletas] = useState([]); 
  const [editando, setEditando] = useState(false);
  const [loading, setLoading] = useState(true);

  const userId = localStorage.getItem("userId");

  useEffect(() => {
    cargarDatos();
  }, []);

  const cargarDatos = async () => {
    try {
      if (!userId) return;
      
      const dataUser = await getUserProfile(userId);
      setUsuario({ ...dataUser, password: "" });

      const dataBoletas = await getBoletasByUser(userId);
      
      // 🔥 VALIDACIÓN DE SEGURIDAD:
      // Si dataBoletas es una lista real, la guardamos. Si no, guardamos lista vacía.
      if (Array.isArray(dataBoletas)) {
        setBoletas(dataBoletas);
      } else {
        console.warn("La respuesta de boletas no fue una lista:", dataBoletas);
        setBoletas([]);
      }
      
    } catch (error) {
      console.error("Error cargando perfil", error);
      setBoletas([]); // En caso de error, aseguramos que sea una lista vacía
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  };

  const guardarCambios = async () => {
    try {
      await updateUserProfile(userId, usuario);
      alert("✅ Perfil actualizado correctamente");
      setEditando(false);
      cargarDatos();
    } catch (error) {
      alert("Error al actualizar perfil");
    }
  };

  if (loading) return <div className="text-white text-center mt-5">Cargando perfil...</div>;

  return (
    <div className="container mt-5 mb-5">
      <div className="row justify-content-center">
        
        {/* COLUMNA IZQUIERDA: TARJETA DE PERFIL */}
        <div className="col-md-5">
          <div className="card p-3 card-perfil bg-dark text-white shadow-lg border-secondary">
            <div className="card-body text-center">
              <img
                src="assets/img/jax.webp"
                className="rounded-circle mb-3 border border-3 border-warning"
                alt="Avatar"
                width="120"
              />
              
              {editando ? (
                <div className="text-start">
                  <div className="mb-2">
                    <label className="form-label">Nombre</label>
                    <input type="text" name="nombre" className="form-control" value={usuario.nombre} onChange={handleChange} />
                  </div>
                  <div className="mb-2">
                    <label className="form-label">Correo</label>
                    <input type="email" name="email" className="form-control" value={usuario.email} onChange={handleChange} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Nueva Contraseña</label>
                    <input type="password" name="password" className="form-control" placeholder="Opcional" value={usuario.password} onChange={handleChange} />
                  </div>
                  <div className="d-flex gap-2">
                    <button className="btn btn-success w-100" onClick={guardarCambios}>Guardar</button>
                    <button className="btn btn-secondary w-100" onClick={() => setEditando(false)}>Cancelar</button>
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="card-title fw-bold text-warning">{usuario.nombre}</h3>
                  <p className="card-text text-muted">{usuario.email}</p>
                  <hr className="border-secondary"/>
                  <div className="d-flex justify-content-around mb-3">
                    <div>
                        <h5 className="mb-0 fw-bold text-info">1200</h5>
                        <small>Puntos Level-Up</small>
                    </div>
                    <div>
                        <h5 className="mb-0 fw-bold text-warning">Oro</h5>
                        <small>Rango</small>
                    </div>
                  </div>
                  
                  <button className="btn btn-outline-light w-100 mt-2" onClick={() => setEditando(true)}>
                    <i className="fas fa-edit me-2"></i> Editar Perfil
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: HISTORIAL DE COMPRAS */}
        <div className="col-md-7">
          <h3 className="text-white mb-4 border-bottom pb-2">📦 Mis Compras Recientes</h3>
          
          <div className="d-flex flex-column gap-3">
            
            {/* 🔥 BLINDAJE EN EL RENDERIZADO: Validamos que sea array y tenga datos */}
            {!Array.isArray(boletas) || boletas.length === 0 ? (
                <div className="alert alert-info">Aún no has realizado compras. ¡Ve a la tienda! 🎮</div>
            ) : (
                boletas.map((boleta) => (
                    <div key={boleta.id} className="card bg-secondary text-white border-0 shadow-sm">
                        <div className="card-header d-flex justify-content-between align-items-center bg-dark bg-opacity-50">
                            <span className="fw-bold text-warning">Orden #{boleta.id}</span>
                            <span className="small text-light">
                                {boleta.fecha ? new Date(boleta.fecha).toLocaleDateString() : "Fecha desconocida"}
                            </span>
                        </div>
                        <div className="card-body">
                            {/* Verificamos que boleta.detalles exista antes de mapear */}
                            {boleta.detalles && boleta.detalles.map((detalle) => (
                                <div key={detalle.id} className="d-flex align-items-center mb-2 border-bottom border-dark pb-2">
                                    <div className="flex-grow-1">
                                        {/* Acceso seguro a producto.nombre */}
                                        <h6 className="mb-0">
                                            {detalle.producto ? detalle.producto.nombre : "Producto desconocido"}
                                        </h6>
                                        <small className="text-light">Cant: {detalle.cantidad}</small>
                                    </div>
                                    <span className="fw-bold text-success">
                                        ${(detalle.precioUnitario || 0).toLocaleString("es-CL")}
                                    </span>
                                </div>
                            ))}
                            
                            <div className="text-end mt-2 pt-2">
                                <span className="fs-5 fw-bold">
                                    Total Pagado: ${(boleta.total || 0).toLocaleString("es-CL")}
                                </span>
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