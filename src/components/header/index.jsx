import { Link, useLocation } from "react-router-dom";
import "./styles.css";
import Logo from "../../assets/logo.png";
import { useState } from "react";

function Header() {
  const { pathname } = useLocation();
  const [toggleNavBar, setToggleNavBar] = useState(false);

  return (
    <header className={toggleNavBar ? "expanded" : ""}>
      <nav>
        <Link to="/">
          <img id="logo" src={Logo} />
        </Link>
        <ul>
          <Link to="/">
            <li className={pathname === "/" ? "active" : ""}>Home</li>
          </Link>
          <Link to="filmes">
            <li className={pathname === "/filmes" ? "active" : ""}>Filmes</li>
          </Link>
          <Link to="fotos">
            <li className={pathname === "/fotos" ? "active" : ""}>Fotos</li>
          </Link>
          <Link to="contato">
            <li className={pathname === "/contato" ? "active" : ""}>Contato</li>
          </Link>
          <Link to="comentarios">
            <li className={pathname === "/comentarios" ? "active" : ""}>
              Comentários
            </li>
          </Link>
        </ul>
        <div className="btn-toggle-nav">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            onClick={() => setToggleNavBar(!toggleNavBar)}
          >
            <path
              d="M4 6H20M4 12H20M4 18H20"
              stroke-width="1"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>
      </nav>
    </header>
  );
}

export default Header;
