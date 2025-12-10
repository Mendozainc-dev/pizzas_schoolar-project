import { useState } from "react";
import "./OrderForm.css";

interface OrderFormProps {
  onSubmit: (values: { name: string; phone: string; address: string }) => void;
  onCancel: () => void;
  isSubmitting: boolean;
  statusMessage?: string;
  statusType?: "success" | "error" | "";
}

function OrderForm({
  onSubmit,
  onCancel,
  isSubmitting,
  statusMessage,
  statusType = "",
}: OrderFormProps) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit({ name, phone, address });
  };

  return (
    <section className="order-form" aria-labelledby="order-form-title">
      <div className="order-form__header">
        <h3 id="order-form-title">Datos del cliente</h3>
        <button type="button" className="text-button" onClick={onCancel}>
          Ocultar
        </button>
      </div>
      <p className="order-form__hint">
        Después de ordenar necesitamos tus datos para entregar la pizza.
      </p>

      <form className="order-form__grid" onSubmit={handleSubmit}>
        <label>
          Nombre completo
          <input
            type="text"
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
        </label>
        <label>
          Teléfono
          <input
            type="tel"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
            required
          />
        </label>
        <label className="order-form__full">
          Dirección
          <textarea
            value={address}
            onChange={(event) => setAddress(event.target.value)}
            rows={3}
            required
          />
        </label>
        <div className="order-form__full order-form__actions">
          <button
            className="primary-button"
            type="submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Enviando..." : "Enviar pedido"}
          </button>
          {statusMessage && (
            <span className={`order-form__status ${statusType}`}>
              {statusMessage}
            </span>
          )}
        </div>
      </form>
    </section>
  );
}

export default OrderForm;

