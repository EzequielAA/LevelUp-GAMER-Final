import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
// Asegúrate de que la ruta sea correcta
import { login } from "../services/authService"; 

export default function Login() {
  const [correo, setCorreo] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      // 🔥 AQUI ESTABA EL DETALLE: 
      // Pasamos 'correo' como primer argumento, el servicio lo enviará como 'email' al backend
      const res = await login(correo, password);

      alert("Inicio de sesión exitoso 🚀");

      // 🔥 Lógica de Redirección (Ahora sí funcionará porque el backend envía el role)
      // El backend devuelve "ADMIN" o "CLIENTE" (según tu Enum Role en Java)
      if (res.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/perfil"); // O a la tienda
      }

    } catch (err) {
      console.error(err);
      setError("⚠ Credenciales incorrectas o usuario no existe");
    }
  };

  return (
    <div className="container mt-5">
      <div className="card-perfil mx-auto" style={{ maxWidth: "400px" }}>
        <h2>Iniciar Sesión</h2>

        {error && (
          <p className="text-danger text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit}>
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

          <div className="mb-3">
            <label className="form-label">Contraseña</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="btn btn-accent w-100">
            Iniciar Sesión
          </button>

          <p className="mt-2">
            ¿No tienes cuenta? <Link to="/registro">Regístrate Aquí</Link>
          </p>
        </form>
      </div>
    </div>
  );
}