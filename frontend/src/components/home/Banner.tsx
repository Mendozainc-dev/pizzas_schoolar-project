import { useEffect, useState } from "react";
import { pizzas } from "../../data/pizzas";
import "./Banner.css";

function Banner() {
  const sliderImages = pizzas.map((pizza) => pizza.image).slice(0, 3);
  const hasSlides = sliderImages.length > 0;
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (!hasSlides) {
      return () => undefined;
    }
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % sliderImages.length);
    }, 30000);
    return () => clearInterval(interval);
  }, [hasSlides, sliderImages.length]);

  if (!hasSlides) {
    return null;
  }

  return (
    <section className="banner">
      <div className="banner__logo">
        <p>Slogan de la empresa con letra grande y llamativa</p>
        <h1>Pizza Schoolar</h1>
      </div>
      <div className="banner__slider" aria-label="Galería de pizzas">
        {sliderImages.map((image, index) => (
          <div
            key={image}
            className={`banner__slide ${
              index === activeIndex ? "is-active" : ""
            }`}
            style={{ backgroundImage: `url(${image})` }}
          />
        ))}
      </div>
    </section>
  );
}

export default Banner;
