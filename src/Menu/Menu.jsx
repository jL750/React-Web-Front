import React from "react";
import {Link} from "react-router-dom";

function Menu () {
  return (
    <nav style={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
      <Link to="/" >Accueil</Link>
      <Link to="/login" >Login</Link>
      <Link to="/Inscription" >Inscription</Link>
    </nav>
  );
};

export default Menu;
