import api from "./api";

export const crearBoleta = async (usuarioId, productosCarrito) => {
  // Transformamos el carrito al formato que pide Java (BoletaRequest)
  // Java espera: { usuarioId: 1, productos: [ { productoId: 1, cantidad: 2 } ] }
  
  const payload = {
    usuarioId: usuarioId,
    productos: productosCarrito.map(item => ({
        productoId: item.id,
        cantidad: item.cantidad
    }))
  };

  try {
    const response = await api.post("/boletas", payload);
    return response.data;
  } catch (error) {
    console.error("Error al procesar la compra", error);
    throw error;
  }
};
export const getBoletasByUser = async (userId) => {
  const response = await api.get(`/boletas/usuario/${userId}`);
  return response.data;
};