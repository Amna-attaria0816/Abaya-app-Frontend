const BASE = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const CATEGORIES = ["Classic", "Open Front", "Butterfly", "Embroidered", "Casual"];

export const money = (n) => `Rs. ${Number(n || 0).toLocaleString("en-PK")}`;

export const shippingFor = (subtotal) => (subtotal >= 15000 || subtotal === 0 ? 0 : 500);

export async function api(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("veloura_token");
  const res = await fetch(`${BASE}${path}`, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}
