import React from "react";

const CardPizza = ({ name, price, ingredients, img }) => {
  return (
    <div className="card p-3 shadow" style={{ width: "100%", maxWidth: "300px" }}>
      <img src={img} className="card-img-top" alt={name} style={{ height: "250px", objectFit: "cover" }} />

      <div className="card-body">
        <h4 className="card-title">{name}</h4>
        <p><strong>Ingredientes:</strong></p>
        <p>{ingredients.join(", ")}</p>

        <h5 className="mt-3">Precio: ${price.toLocaleString("es-CL")}</h5>

        <button className="btn btn-dark w-100 mt-2">Añadir 🛒</button>
      </div>
    </div>
  );
};

export default CardPizza;
