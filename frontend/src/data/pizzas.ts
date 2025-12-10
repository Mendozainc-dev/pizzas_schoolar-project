import pizzaMexicanaImage from "../assets/pizza_Mexicana.jpg";
import pizzaHawaianaImage from "../assets/pizza_Hawaiana.jpg";
import pizzaTropicalImage from "../assets/pizza_Tropical.jpg";
import pizzaCombinadaImage from "../assets/pizza_Combinada.jpg";

export interface Pizza {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export const pizzas: Pizza[] = [
  {
    id: "mexicana",
    name: "Pizza Mexicana",
    description: "Clásica combinación con chorizo, frijoles y queso fundido.",
    price: 150,
    image: pizzaMexicanaImage,
  },
  {
    id: "hawaiana",
    name: "Pizza Hawaiana",
    description: "Piña caramelizada, jamón y queso mozzarella extra.",
    price: 180,
    image: pizzaHawaianaImage,
  },
  {
    id: "tropical",
    name: "Pizza Tropical",
    description: "Toque dulce con mango y contraste fresco de albahaca.",
    price: 210,
    image: pizzaTropicalImage,
  },
  {
    id: "combinada",
    name: "Pizza Combinada",
    description: "Todo en una: carnes frías, vegetales y mozzarella.",
    price: 230,
    image: pizzaCombinadaImage,
  },
];

