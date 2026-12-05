import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("veloura_cart")) || [];
    } catch {
      return [];
    }
  });
  const [toast, setToast] = useState("");

  useEffect(() => {
    localStorage.setItem("veloura_cart", JSON.stringify(items));
  }, [items]);

  const notify = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2200);
  };

  const keyOf = (i) => `${i.product}-${i.size}-${i.color}`;

  const addItem = (item) => {
    setItems((prev) => {
      const found = prev.find((i) => keyOf(i) === keyOf(item));
      if (found) return prev.map((i) => (keyOf(i) === keyOf(item) ? { ...i, qty: i.qty + item.qty } : i));
      return [...prev, item];
    });
    notify("Added to your cart");
  };

  const updateQty = (key, qty) => setItems((prev) => prev.map((i) => (keyOf(i) === key ? { ...i, qty: Math.max(1, qty) } : i)));

  const removeItem = (key) => setItems((prev) => prev.filter((i) => keyOf(i) !== key));

  const clearCart = () => setItems([]);

  const count = items.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, count, subtotal, keyOf, toast }}>
      {children}
    </CartContext.Provider>
  );
}
