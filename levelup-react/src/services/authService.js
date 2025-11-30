import api from "./api";

// REGISTRO (Crea el usuario)
export const register = async (nombre, email, password) => {
  try {
    const response = await api.post("/auth/register", {
      nombre,
      email,
      password,
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};

// LOGIN (Obtiene Token, Rol e ID)
export const login = async (email, password) => {
  try {
    // 1. Enviar credenciales
    const response = await api.post("/auth/login", { email, password });

    // 2. Si el login es exitoso, guardar TODO en localStorage
    if (response.data.accessToken) {
      localStorage.setItem("token", response.data.accessToken);
      localStorage.setItem("role", response.data.role);
      
      // 🔥 ESTA LÍNEA ES LA CLAVE PARA EL CARRITO:
      localStorage.setItem("userId", response.data.id); 
      localStorage.setItem("email", email);
    }
    return response.data;
  } catch (error) {
    throw error;
  }
};

// LOGOUT (Borrar todo)
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("userId"); // También borramos el ID al salir
};

// Obtener rol actual
export const getCurrentUserRole = () => {
  return localStorage.getItem("role");
};

// Obtener datos frescos del perfil
export const getUserProfile = async (id) => {
  const response = await api.get(`/auth/${id}`);
  return response.data;
};

// Actualizar datos
export const updateUserProfile = async (id, userData) => {
  const response = await api.put(`/auth/${id}`, userData);
  return response.data;
};