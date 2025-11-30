import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { register } from "../services/authService"; // Importamos la función

export default function Registro() {
  const [nombre, setNombre] = useState("");
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState(""); // 🔥 NUEVO CAMPO
  const [edad, setEdad] = useState("");
  const [codigo, setCodigo] = useState("");
  const [error, setError] = useState(""); // Para mostrar errores del backend
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // Limpiar errores previos
    let mensaje = "";

    // 1. Validación Local (Edad)
    if (edad < 18) {
      alert("No puedes registrarte, debes ser mayor de edad.");
      return;
    }

    try {
      // 2. LLAMADA AL BACKEND
      // Enviamos nombre, correo y password
      await register(nombre, correo, password);

      // 3. Lógica de Mensajes (Solo visual, el backend ya aplicó la regla real)
      if (correo.endsWith("@duocuc.cl") && codigo !== "") {
        mensaje = "Registro exitoso! +100 puntos Level-Up y 30% de descuento DUOC aplicado.";
      } else if (correo.endsWith("@duocuc.cl")) {
        mensaje = "Registro exitoso! Se ha aplicado tu 30% de descuento DUOC.";
      } else if (codigo !== "") {
        mensaje = "Registro exitoso! Bonificación de 100 puntos agregada.";
      } else {
        mensaje = "Felicidades, te has registrado correctamente.";
      }

      alert(mensaje);
      
      // 4. Redirigir al Login para que obtenga su Token
      navigate("/login"); 

    } catch (err) {
      console.error(err);
      // Si el backend dice "El correo ya existe", lo mostramos aquí
      if (err.response && err.response.data) {
        setError(err.response.data); 
      } else {
        setError("Error al registrarse. Intente nuevamente.");
      }
    }
  };

  return (
    <div className="container mt-5">
      <div className="card-perfil mx-auto" style={{ maxWidth: "400px" }}>
        <h2>Registro</h2>
        
        {/* Mostrar errores del backend */}
        {error && <p className="text-danger text-center">{error}</p>}

        <form onSubmit={handleSubmit}>
          
          <div className="mb-3">
            <label className="form-label">Nombre Completo</label>
            <input
              type="text"
              className="form-control"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Correo Electrónico</label>
            <input
              type="email"
              className="form-control"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
              required
            />
          </div>

          {/* 🔥 CAMPO DE CONTRASEÑA AGREGADO */}
          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength="4"
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Edad</label>
            <input
              type="number"
              className="form-control"
              value={edad}
              onChange={(e) => setEdad(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Código de Invitado (opcional)</label>
            <input
              type="text"
              className="form-control"
              value={codigo}
              onChange={(e) => setCodigo(e.target.value)}
            />
          </div>

          <button type="submit" className="btn btn-accent w-100">
            Registrarse
          </button>

          <p className="mt-2">
            ¿Ya tienes una cuenta? <Link to="/login">Inicia Sesión</Link>
          </p>
        </form>
      </div>
    </div>
  );
}