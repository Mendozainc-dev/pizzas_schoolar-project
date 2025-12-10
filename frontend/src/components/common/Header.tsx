import { NavLink } from "react-router-dom";
import Logo from "../../assets/Logo_pizzeria.svg";
import "./Header.css";

function Header() {
  return (
    <header className="hero-header">
      <div className="hero-header__logo">
        <img src={Logo} alt="Logo de la pizzería" width={80} height={80} />
        <div>
          <p>Pizza Schoolar</p>
          <small>LLegaron las PIPZAS</small>
        </div>
      </div>
      <nav className="hero-header__nav">
        <NavLink to="/" end>
          Inicio
        </NavLink>
        <NavLink to="/admin">Administrador</NavLink>
      </nav>
    </header>
  );
}

export default Header;
