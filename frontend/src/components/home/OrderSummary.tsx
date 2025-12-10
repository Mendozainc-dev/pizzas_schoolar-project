import "./OrderSummary.css";
import type { CartItem } from "../../types/order";

interface OrderSummaryProps {
  items: CartItem[];
  onIncrement: (id: string) => void;
  onDecrement: (id: string) => void;
  onClear: () => void;
  onOrder: () => void;
  total: number;
}

function OrderSummary({
  items,
  total,
  onIncrement,
  onDecrement,
  onClear,
  onOrder,
}: OrderSummaryProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <section className="order-panel" aria-labelledby="order-panel-title">
      <div className="order-panel__header">
        <div>
          <h2 id="order-panel-title">Tu pedido</h2>
          <p>Mira los sabores seleccionados antes de confirmar.</p>
        </div>
        <button type="button" className="text-button" onClick={onClear}>
          Vaciar todo
        </button>
      </div>

      <ul className="order-panel__list">
        {items.map((item) => (
          <li key={item.id} className="order-panel__item">
            <div>
              <p className="order-panel__item-name">{item.name}</p>
              <p className="order-panel__item-price">
                ${item.price} · {item.quantity} pieza(s)
              </p>
            </div>
            <div className="order-panel__actions">
              <button
                type="button"
                onClick={() => onDecrement(item.id)}
                aria-label={`Disminuir ${item.name}`}
              >
                −
              </button>
              <span>{item.quantity}</span>
              <button
                type="button"
                onClick={() => onIncrement(item.id)}
                aria-label={`Incrementar ${item.name}`}
              >
                +
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="order-panel__footer">
        <div>
          <p>Total a pagar</p>
          <strong>${total.toFixed(2)}</strong>
        </div>
        <button type="button" className="primary-button" onClick={onOrder}>
          Ordenar
        </button>
      </div>
    </section>
  );
}

export default OrderSummary;

