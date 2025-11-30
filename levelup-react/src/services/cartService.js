// Maneja el carrito en el navegador
export const addToCart = (product) => {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  // Verificar si ya existe para sumar cantidad
  const existingItem = cart.find((item) => item.id === product.id);
  
  if (existingItem) {
    existingItem.cantidad += 1;
  } else {
    cart.push({ ...product, cantidad: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
};

export const getCart = () => {
  return JSON.parse(localStorage.getItem("cart")) || [];
};

export const removeFromCart = (productId) => {
  let cart = getCart();
  cart = cart.filter((item) => item.id !== productId);
  localStorage.setItem("cart", JSON.stringify(cart));
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem("cart");
};