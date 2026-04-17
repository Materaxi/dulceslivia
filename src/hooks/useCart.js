import { useState, useCallback } from "react";
import { CONFIG } from "../config";

/**
 * useCart — gestión completa del carrito de compras
 * Expone: cart, cartCount, cartTotal, addToCart, updateQty, removeItem, clearCart, sendWhatsApp
 */
export function useCart() {
  const [cart, setCart] = useState([]);

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);
  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  }, []);

  const updateQty = useCallback((id, delta) => {
    setCart((prev) =>
      prev
        .map((i) => (i.id === id ? { ...i, qty: Math.max(0, i.qty + delta) } : i))
        .filter((i) => i.qty > 0)
    );
  }, []);

  const removeItem = useCallback((id) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const sendWhatsApp = useCallback(() => {
    if (cart.length === 0) return;
    const lines = cart
      .map((i) => `• ${i.name} x${i.qty} — Bs. ${(i.price * i.qty).toFixed(2)}`)
      .join("\n");
    const msg =
      `🍫 *¡Hola ${CONFIG.businessName}!* 🍫\n\n` +
      `Quiero realizar el siguiente pedido:\n\n${lines}\n\n` +
      `💰 *Total: Bs. ${cartTotal.toFixed(2)}*\n\n` +
      `¡Gracias! 😊`;
    window.open(
      `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank"
    );
  }, [cart, cartTotal]);

  return {
    cart,
    cartCount,
    cartTotal,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    sendWhatsApp,
  };
}
