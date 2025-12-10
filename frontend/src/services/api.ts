const API_URL = import.meta.env.VITE_API_URL ?? "http://localhost:3013";

export interface OrderItemPayload {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CustomerPayload {
  name: string;
  phone: string;
  address: string;
}

export async function submitOrder(
  items: OrderItemPayload[],
  customer: CustomerPayload,
) {
  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ items, customer }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "No se pudo registrar el pedido");
  }

  return response.json();
}

export async function adminLogin(username: string, password: string) {
  const response = await fetch(`${API_URL}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "Credenciales incorrectas");
  }

  return response.json();
}

export async function fetchOrders(token: string) {
  const response = await fetch(`${API_URL}/api/admin/orders`, {
    headers: {
      "x-admin-token": token,
    },
  });

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(error.message || "No se pudieron obtener los pedidos");
  }

  return response.json();
}

export async function updateOrderStatus(
  token: string,
  orderId: number,
  status: "pendiente" | "enviado",
) {
  const response = await fetch(
    `${API_URL}/api/admin/orders/${orderId}/status`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        "x-admin-token": token,
      },
      body: JSON.stringify({ status }),
    },
  );

  if (!response.ok) {
    const error = await response.json().catch(() => ({}));
    throw new Error(
      error.message || "No se pudo actualizar el estado del pedido",
    );
  }

  return response.json();
}
