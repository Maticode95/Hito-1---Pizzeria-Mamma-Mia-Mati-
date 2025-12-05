import React from "react";
import Header from "../src/Header.jsx";
import CardPizza from "../src/CardPizza.jsx";

const Home = () => {
  return (
    <div className="bg-light py-5">
      <Header />

      <div className="container mt-5">
        <div className="row g-4 d-flex justify-content-center">

        <div className="col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center">
        <CardPizza
          name="Napolitana"
          price={5950}
              img="/napolitana.jpg"
          ingredients={["mozzarella", "tomates", "jamón", "orégano"]}
        />
        </div>

        <div className="col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center">
        <CardPizza
          name="Española"
          price={6950}
              img="/espanola.jpg"
          ingredients={["mozzarella", "gorgonzola", "parmesano", "provolone"]}
        />
        </div>

        <div className="col-lg-4 col-md-6 col-sm-12 d-flex justify-content-center">
        <CardPizza
          name="Pepperoni"
          price={6950}
              img="/pepperoni.jpg"
          ingredients={["mozzarella", "pepperoni", "orégano"]}
        />
        </div>

        </div>
      </div>
    </div>
  );
};

export default Home;
