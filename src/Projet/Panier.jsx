import React, { useContext, useState } from "react";
import { PanierContext } from "./Context/PanierContext";
import DetailProduitPanier from "./DetailProduitPanier";

function Panier() {
  const { panier, supprimerArticle, modifierQuantite } = useContext(PanierContext);
  const [produitDetail, setProduitDetail] = useState(null); // produit à afficher en détail

  const augmenter = (id, quantite) => modifierQuantite(id, quantite + 1);
  const diminuer = (id, quantite) => modifierQuantite(id, Math.max(1, quantite - 1));

  const total = panier.reduce((acc, item) => acc + item.prix * (item.quantite || 1), 0);

  const styles = {
    // ... mêmes styles que précédemment
  };

  return (
    <div style={{ maxWidth: "900px", margin: "40px auto", padding: "0 20px" }}>
      <h2 style={{ fontSize: "28px", fontWeight: 600, marginBottom: "20px" }}>🛒 Mon Panier</h2>
      <p style={{ fontSize: "20px", fontWeight: 500, marginBottom: "20px" }}>Total : {total.toFixed(2)} €</p>

      {panier.length === 0 ? (
        <p>Votre panier est vide.</p>
      ) : (
        panier.map((item) => (
          <div key={item._id} style={{ border: "1px solid #ddd", borderRadius: "10px", padding: "15px", marginBottom: "15px", display: "flex", alignItems: "center", background: "#fff", boxShadow: "0 2px 5px rgba(0,0,0,0.05)" }}>
            <img src={item.image} alt={item.nom} style={{ width: "80px", height: "80px", objectFit: "cover", borderRadius: "8px", marginRight: "15px" }} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: "16px", fontWeight: 500, marginBottom: "10px" }}>
                {item.nom} - {item.prix} €
              </div>

              <div style={{ display: "flex", alignItems: "center", marginBottom: "10px" }}>
                <button onClick={() => diminuer(item._id, item.quantite)} style={{ padding: "5px 12px", backgroundColor: "#4EA3FF", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: 600 }}>−</button>
                <span style={{ margin: "0 10px" }}>{item.quantite || 1}</span>
                <button onClick={() => augmenter(item._id, item.quantite)} style={{ padding: "5px 12px", backgroundColor: "#4EA3FF", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer", fontWeight: 600 }}>+</button>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button style={{ padding: "5px 10px", backgroundColor: "#00bcd4", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }} onClick={() => setProduitDetail(item)}>Détail</button>
                <button style={{ padding: "5px 10px", backgroundColor: "#ff4e4e", color: "#fff", border: "none", borderRadius: "5px", cursor: "pointer" }} onClick={() => supprimerArticle(item._id)}>Supprimer</button>
              </div>
            </div>
          </div>
        ))
      )}

      {/* Affichage du détail */}
      {produitDetail && <DetailProduitPanier produit={produitDetail} onClose={() => setProduitDetail(null)} />}
    </div>
  );
}

export default Panier;
