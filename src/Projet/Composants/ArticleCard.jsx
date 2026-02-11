import React, { useContext } from "react";
import { PanierContext } from "../Context/PanierContext";

function ArticleCard({ produit }) {
  const { ajouterAuPanier } = useContext(PanierContext);

  const styles = {
    card: {
      background: "#ffffff",
      border: "1.5px solid #000",
      borderRadius: "16px",
      padding: "18px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
      textAlign: "center",
    },
    image: {
      width: "100%",
      height: "180px",
      objectFit: "cover",
      borderRadius: "10px",
      marginBottom: "10px",
    },
    name: { fontSize: "16px", fontWeight: "600", marginBottom: "5px" },
    price: { fontSize: "15px", marginBottom: "10px" },
    button: {
      padding: "10px",
      width: "100%",
      backgroundColor: "#4EA3FF",
      border: "none",
      borderRadius: "25px",
      color: "#fff",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500",
    },
  };

  return (
    <div style={styles.card}>
      <img src={produit.image} alt={produit.nom} style={styles.image} />
      <div style={styles.name}>{produit.nom}</div>
      <div style={styles.price}>{produit.prix} €</div>
      <button
        style={styles.button}
        onClick={() => ajouterAuPanier(produit)}
        onMouseEnter={(e) => (e.target.style.backgroundColor = "#3793f5")}
        onMouseLeave={(e) => (e.target.style.backgroundColor = "#4EA3FF")}
      >
        Ajouter au panier
      </button>
    </div>
  );
}

export default ArticleCard;
