import "./Card.css";

interface CardProps {
  title: string;
  description: string;
  image: string;
  price: number;
  onAdd: () => void;
}

function Card({ title, description, image, price, onAdd }: CardProps) {
  return (
    <div className="card">
      <div className="card__media">
        <img className="image_cards" src={image} alt={title} loading="lazy" />
      </div>
      <div className="card-body">
        <h3 className="card-title">{title}</h3>
        <p className="card-text">{description}</p>
        <p className="card-price">${price}</p>
        <button className="card-button" onClick={onAdd}>
          Agregar
        </button>
      </div>
    </div>
  );
}

export default Card;
