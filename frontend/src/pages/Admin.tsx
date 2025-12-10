import { useState } from "react";
import "./Admin.css";
import { adminLogin, fetchOrders, updateOrderStatus } from "../services/api";

interface Order {
  id: number;
  customer_name: string;
  phone: string;
  address: string;
  items: { name: string; quantity: number }[];
  total: number;
  status: "pendiente" | "enviado";
  created_at: string;
}

function Admin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);
  const [ordersLoading, setOrdersLoading] = useState(false);

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setStatus("");
    try {
      const { token: newToken } = await adminLogin(username, password);
      setToken(newToken);
      setUsername("");
      setPassword("");
      await loadOrders(newToken);
      setStatus("Inicio de sesión exitoso.");
    } catch (error) {
      setStatus(error instanceof Error ? error.message : "Error al iniciar");
    } finally {
      setLoading(false);
    }
  };

  const loadOrders = async (authToken: string) => {
    setOrdersLoading(true);
    try {
      const data = await fetchOrders(authToken);
      setOrders(data.orders || []);
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Error al consultar pedidos",
      );
    } finally {
      setOrdersLoading(false);
    }
  };

  const handleRefresh = () => {
    if (token) {
      loadOrders(token);
    }
  };

  const handleLogout = () => {
    setToken(null);
    setOrders([]);
    setStatus("");
  };

  const handleStatusChange = async (orderId: number) => {
    if (!token) return;

    setLoading(true);
    try {
      await updateOrderStatus(token, orderId, "enviado");
      await loadOrders(token);
      setStatus("Estado actualizado correctamente");
    } catch (error) {
      setStatus(
        error instanceof Error ? error.message : "Error al actualizar estado",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="admin-page">
      <div className="admin-card">
        <h1>Panel administrador</h1>
        <p>Ingresa con usuario y contraseña para revisar pedidos.</p>

        {!token ? (
          <form className="admin-form" onSubmit={handleLogin}>
            <label>
              Usuario
              <input
                type="text"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </label>
            <label>
              Contraseña
              <input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </label>
            <button className="primary-button" type="submit" disabled={loading}>
              {loading ? "Ingresando..." : "Entrar"}
            </button>
            <small className="admin-hint"></small>
          </form>
        ) : (
          <div className="admin-actions">
            <button className="primary-button" onClick={handleRefresh}>
              {ordersLoading ? "Actualizando..." : "Actualizar pedidos"}
            </button>
            <button className="text-button" onClick={handleLogout}>
              Cerrar sesión
            </button>
          </div>
        )}

        {status && <p className="admin-status">{status}</p>}

        {token && (
          <section className="orders-table" aria-live="polite">
            {orders.length === 0 ? (
              <p>No hay pedidos todavía.</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Cliente</th>
                    <th>Contacto</th>
                    <th>Pizzas</th>
                    <th>Total</th>
                    <th>Estado</th>
                    <th>Fecha</th>
                    <th>Acción</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.customer_name}</td>
                      <td>
                        <span>{order.phone}</span>
                        <br />
                        <small>{order.address}</small>
                      </td>
                      <td>
                        {order.items.map((item) => (
                          <div key={`${order.id}-${item.name}`}>
                            {item.name} · {item.quantity}
                          </div>
                        ))}
                      </td>
                      <td>${order.total.toFixed(2)}</td>
                      <td>
                        <span
                          className={`order-status order-status--${order.status || "pendiente"}`}
                        >
                          {order.status === "enviado" ? "Enviado" : "Pendiente"}
                        </span>
                      </td>
                      <td>
                        {new Date(order.created_at).toLocaleString("es-MX", {
                          dateStyle: "short",
                          timeStyle: "short",
                        })}
                      </td>
                      <td>
                        {order.status === "pendiente" && (
                          <button
                            className="status-button"
                            onClick={() => handleStatusChange(order.id)}
                            disabled={loading}
                          >
                            Marcar como enviado
                          </button>
                        )}
                        {order.status === "enviado" && (
                          <span className="status-sent">✓ Enviado</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}
      </div>
    </section>
  );
}

export default Admin;
