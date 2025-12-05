import React from "react";

const Navbar = () => {
  // Simulación de login
  const token = true; // ✔ cambias a false y verás Login / Register

  const total = 5950; // Monto fijo por ahora

  return (
    <nav className="navbar navbar-dark bg-dark px-4">
      <h3 className="text-white">Pizzería Mamma Mia!</h3>

      <div className="d-flex gap-2">

        {/* Always visible */}
        <button className="btn btn-outline-light">🍕 Home</button>
        <button className="btn btn-outline-light">
          🛒 Total: ${total.toLocaleString("es-CL")}
        </button>

        {/* Token ternario */}
        {token ? (
          <>
            <button className="btn btn-outline-light">🔓 Profile</button>
            <button className="btn btn-outline-light">🔒 Logout</button>
          </>
        ) : (
          <>
            <button className="btn btn-outline-light">🔐 Login</button>
            <button className="btn btn-outline-light">🔐 Register</button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
