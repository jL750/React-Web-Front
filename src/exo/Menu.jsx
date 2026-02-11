import React from "react";
import {link} from "react-router-dom";

const Menu =() => {
    return(
        <nav styles={{ padding: "10px", backgroundColor: "#f0f0f0" }}>
            <link to="/">Accueil</link>
            <link to="/login">Connexion</link>
            <link to="/Inscription">Inscription</link>
        </nav>
    );
};

export default Menu