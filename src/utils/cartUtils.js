// src/utils/cartUtils.js
export const calculateTotal = (cart = []) => {
  return cart.reduce((total, item) => total + (Number(item.price || 0) * Number(item.quantity || 0)), 0);
};

export const addToCart = (cart = [], product = {}) => {
  const existing = cart.find(i => i.id === product.id);
  if (existing) {
    return cart.map(i => i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
  }
  return [...cart, { ...product, quantity: 1 }];
};

export const removeFromCart = (cart = [], productId) => {
  return cart.filter(i => i.id !== productId);
};
