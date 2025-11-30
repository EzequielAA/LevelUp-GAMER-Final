import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom"; // useParams para leer ID
import { createProduct, getProductById, updateProduct } from "../services/productService";

export default function AdminProductos() {
  const navigate = useNavigate();
  const { id } = useParams(); // Obtenemos el ID de la URL (si existe)
  const isEditing = !!id; // Verdadero si estamos editando

  const [producto, setProducto] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock: "",
    imagenUrl: "",
    categoriaId: "1"
  });

  // Si hay ID, cargamos los datos del producto al iniciar
  useEffect(() => {
    if (isEditing) {
      cargarProducto();
    }
  }, [id]);

  const cargarProducto = async () => {
    try {
      const data = await getProductById(id);
      setProducto({
        nombre: data.nombre,
        descripcion: data.descripcion,
        precio: data.precio,
        stock: data.stock,
        imagenUrl: data.imagenUrl,
        categoriaId: data.categoria ? data.categoria.id : "1"
      });
    } catch (error) {
      alert("Error al cargar producto");
      navigate("/admin");
    }
  };

  const handleChange = (e) => {
    setProducto({ ...producto, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (!producto.nombre || !producto.precio || !producto.stock) {
      alert("⚠️ Por favor completa los campos obligatorios");
      return;
    }

    const payload = {
      nombre: producto.nombre,
      descripcion: producto.descripcion,
      precio: parseInt(producto.precio),
      stock: parseInt(producto.stock),
      imagenUrl: producto.imagenUrl || "https://via.placeholder.com/300x200?text=Sin+Imagen",
      categoria: { id: parseInt(producto.categoriaId) }
    };

    try {
      if (isEditing) {
        // MODO EDICIÓN
        await updateProduct(id, payload);
        alert("✅ Producto actualizado correctamente!");
      } else {
        // MODO CREACIÓN
        await createProduct(payload);
        alert("✅ Producto creado exitosamente!");
      }
      navigate("/");
    } catch (error) {
      console.error(error);
      alert("❌ Error al guardar. Verifica que seas ADMIN.");
    }
  };

  return (
    <div className="container mt-5 mb-5">
      <h1 className="text-center mb-4 text-white" style={{ fontFamily: "'Press Start 2P', cursive", textShadow: "0 0 10px #00d2ff" }}>
        {isEditing ? "EDITAR PRODUCTO" : "NUEVO PRODUCTO"}
      </h1>

      <button className="btn btn-outline-info mb-4" onClick={() => navigate("/")}>
        <i className="fas fa-arrow-left"></i> Volver a la Tienda
      </button>

      <div className="row">
        {/* COLUMNA IZQUIERDA: FORMULARIO */}
        <div className="col-lg-6">
          <div className="card bg-dark text-white shadow-lg border-0" style={{ border: "1px solid #444" }}>
            <div className={`card-header text-center fw-bold ${isEditing ? "bg-warning text-dark" : "bg-secondary"}`}>
              {isEditing ? `EDITANDO ID: ${id}` : "CREANDO NUEVO ITEM"}
            </div>
            <div className="card-body p-4">
              
              {/* INPUTS (Iguales que antes) */}
              <div className="mb-3">
                <label className="form-label fw-bold text-info">Nombre *</label>
                <input type="text" className="form-control bg-secondary text-white border-0" name="nombre" value={producto.nombre} onChange={handleChange} />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold text-info">Descripción</label>
                <textarea className="form-control bg-secondary text-white border-0" rows="3" name="descripcion" value={producto.descripcion} onChange={handleChange}></textarea>
              </div>

              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold text-success">Precio *</label>
                  <input type="number" className="form-control bg-secondary text-white border-0" name="precio" value={producto.precio} onChange={handleChange} />
                </div>
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-bold text-warning">Stock *</label>
                  <input type="number" className="form-control bg-secondary text-white border-0" name="stock" value={producto.stock} onChange={handleChange} />
                </div>
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold text-info">ID Categoría</label>
                <input type="number" className="form-control bg-secondary text-white border-0" name="categoriaId" value={producto.categoriaId} onChange={handleChange} />
              </div>

              <div className="mb-4">
                <label className="form-label fw-bold text-info">Imagen (URL)</label>
                <input type="text" className="form-control bg-secondary text-white border-0" name="imagenUrl" value={producto.imagenUrl} onChange={handleChange} />
              </div>

              <button 
                className={`btn w-100 fw-bold py-2 ${isEditing ? "btn-warning" : "btn-primary"}`}
                onClick={handleSubmit}
              >
                {isEditing ? "💾 ACTUALIZAR CAMBIOS" : "💾 CREAR PRODUCTO"}
              </button>

            </div>
          </div>
        </div>

        {/* COLUMNA DERECHA: PREVIEW */}
        <div className="col-lg-6 d-flex flex-column align-items-center justify-content-center mt-4">
          <h4 className="text-white mb-3">Vista Previa</h4>
          <div className="card custom-card shadow" style={{ width: "20rem", border: "2px solid #00d2ff" }}>
            <img src={producto.imagenUrl || "https://via.placeholder.com/300x200"} className="card-img-top" alt="Preview" style={{ height: "220px", objectFit: "cover" }} />
            <div className="card-body bg-dark text-white text-center">
              <h5 className="card-title fw-bold text-truncate">{producto.nombre || "Nombre"}</h5>
              <p className="card-text small text-secondary text-truncate">{producto.descripcion}</p>
              <span className="fs-4 text-warning fw-bold">${producto.precio ? parseInt(producto.precio).toLocaleString("es-CL") : "0"}</span>
              <br/>
              <span className="badge bg-success px-3 py-2 mt-2">Stock: {producto.stock}</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}