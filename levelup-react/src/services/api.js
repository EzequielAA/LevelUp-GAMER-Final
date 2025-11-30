import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api", // Asegúrate que tu backend use /api/v1 o cambia esto
});

// Agregar token automáticamente si existe
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers["Authorization"] = `Bearer ${token}`;
  }
  return config;
});

export default api;