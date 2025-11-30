import api from "./api"; // Usamos la configuración de axios que hicimos antes

// Función para obtener todos los productos (Pública)
export const getAllProducts = async () => {
  try {
    // Llama al endpoint público del backend
    const response = await api.get("/productos"); 
    return response.data;
  } catch (error) {
    console.error("Error al obtener productos", error);
    throw error;
  }
};

// 🔥 NUEVA FUNCIÓN: Solo funcionará si estás logueado como ADMIN
export const createProduct = async (productData) => {
  try {
    // Llama al endpoint protegido del backend (el interceptor agregará el token automáticamente)
    const response = await api.post("/productos", productData);
    return response.data;
  } catch (error) {
    console.error("Error al crear producto", error);
    throw error;
  }
};
// En productService.js

export const getProductById = async (id) => {
  const response = await api.get(`/productos/${id}`);
  return response.data;
};

export const updateProduct = async (id, productData) => {
  try {
    const response = await api.put(`/productos/${id}`, productData);
    return response.data;
  } catch (error) {
    console.error("Error al actualizar", error);
    throw error;
  }
};