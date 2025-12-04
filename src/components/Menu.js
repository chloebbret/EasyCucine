import React from "react";
import "./Menu.css";
import logo from "../EasyCucine.png";
function Menu() {
  return (
    <nav className="Menu">
      <div className="Menu-left">
        <a href="/"><img src={logo} alt="logo" className="Menu-logo" /></a>
      </div>

      <ul className="Menu-links">
        <li><a href="/recettes">Recettes</a></li>
        <li><a href="/favoris">Favoris</a></li>
        <li><a href="/contact">Contact</a></li>
      </ul>
    </nav>
  );
}

export default Menu;
