import React from "react";
import "./Header.css"; // Creamos un CSS para estilos

const Header = () => {
  return (
    <header className="headerContainer">
      <div className="overlay">
        <h1>¡Pizzería Mamma Mia!</h1>
        <p>Las mejores pizzas del país al mejor precio 🍕🔥</p>
      </div>
    </header>
  );
};

export default Header;
