import { useState } from "react";
import Banner from "../components/home/Banner";
import Card from "../components/home/Card";
import OrderSummary from "../components/home/OrderSummary";
import OrderForm from "../components/home/OrderForm";
import PreFooter from "../components/home/PreFooter";
import { pizzas } from "../data/pizzas";
import type { CartItem } from "../types/order";
import { submitOrder } from "../services/api";
import "./Home.css";

function Home() {
  const [cart, setCart] = useState<Record<string, CartItem>>({});
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");

  const cartItems = Object.values(cart);
  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const addPizza = (id: string) => {
    const pizza = pizzas.find((p) => p.id === id);
    if (!pizza) return;
    setCart((prev) => {
      const current = prev[id];
      const quantity = current ? current.quantity + 1 : 1;
      return {
        ...prev,
        [id]: {
          id,
          name: pizza.name,
          price: pizza.price,
          quantity,
        },
      };
    });
  };

  const increment = (id: string) =>
    setCart((prev) => {
      const current = prev[id];
      if (!current) return prev;
      return {
        ...prev,
        [id]: { ...current, quantity: current.quantity + 1 },
      };
    });

  const decrement = (id: string) =>
    setCart((prev) => {
      const current = prev[id];
      if (!current) return prev;
      const nextQuantity = current.quantity - 1;
      if (nextQuantity <= 0) {
        const { [id]: _removed, ...rest } = prev;
        return rest;
      }
      return { ...prev, [id]: { ...current, quantity: nextQuantity } };
    });

  const clearCart = (options?: { keepMessage?: boolean }) => {
    setCart({});
    setShowForm(false);
    if (!options?.keepMessage) {
      setStatusMessage("");
      setStatusType("");
    }
  };

  const handleOrder = () => setShowForm(true);
  const handleCancelForm = () => setShowForm(false);

  const handleSubmit = async (customer: {
    name: string;
    phone: string;
    address: string;
  }) => {
    setIsSubmitting(true);
    setStatusMessage("");
    setStatusType("");
    try {
      await submitOrder(cartItems, customer);
      setStatusMessage("Pedido registrado con éxito ");
      setStatusType("success");
      clearCart({ keepMessage: true });
    } catch (error) {
      setStatusMessage(
        error instanceof Error ? error.message : "Ocurrió un error",
      );
      setStatusType("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="home">
      <Banner />
      <OrderSummary
        items={cartItems}
        total={total}
        onIncrement={increment}
        onDecrement={decrement}
        onClear={clearCart}
        onOrder={handleOrder}
      />

      {statusMessage && !showForm && (
        <p className={`status-message ${statusType}`} role="status">
          {statusMessage}
        </p>
      )}

      {showForm && cartItems.length > 0 && (
        <OrderForm
          onSubmit={handleSubmit}
          onCancel={handleCancelForm}
          isSubmitting={isSubmitting}
          statusMessage={statusMessage}
          statusType={statusType}
        />
      )}

      <section className="pizza-grid" aria-labelledby="pizza-grid-title">
        <div className="pizza-grid__legend">
          <h2 id="pizza-grid-title">Selecciona tus pizzas</h2>
          <p>Elige las opciones que más se te antojen y agrégalas al pedido.</p>
        </div>
        <div className="pizza-grid__list">
          {pizzas.map((pizza) => (
            <Card
              key={pizza.id}
              title={pizza.name}
              description={pizza.description}
              image={pizza.image}
              price={pizza.price}
              onAdd={() => addPizza(pizza.id)}
            />
          ))}
        </div>
      </section>

      <PreFooter />
    </div>
  );
}

export default Home;
