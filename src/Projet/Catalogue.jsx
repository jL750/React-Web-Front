import { useEffect, useState, useMemo, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { PanierContext } from "./Context/PanierContext";
import DetailProduitCatalogue from "./DetailProduitCatalogue";

function Catalogue() {
  const navigate = useNavigate(); // pour redirection
  const { panier, ajouterAuPanier } = useContext(PanierContext);

  const [produits, setProduits] = useState([]);
  const [erreur, setErreur] = useState("");
  const [recherche, setRecherche] = useState("");
   const [produitDetail, setProduitDetail] = useState(null); // Pour le modal

  // Charger les produits depuis le back-end
  useEffect(() => {
    const chargerProduits = async () => {
      try {
        const res = await fetch("http://localhost:3000/api/produits");
        if (!res.ok) throw new Error("Impossible de charger les produits");
        const data = await res.json();
        setProduits(data);
      } catch (err) {
        setErreur(err.message);
      }
    };
    chargerProduits();
  }, []);

  // Filtrer les produits selon la recherche
  const produitsFiltres = useMemo(() => {
    return produits.filter((p) =>
      p.nom.toLowerCase().includes(recherche.toLowerCase())
    );
  }, [produits, recherche]);

  // Styles
  const styles = {
    container: { maxWidth: "1100px", margin: "40px auto", padding: "0 20px" },
    header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px" },
    title: { fontSize: "24px", fontWeight: "600" },
    panierContainer: { display: "flex", alignItems: "center", gap: "15px" },
    panierCompteur: { fontSize: "18px", fontWeight: "500" },
    boutonPanier: {
      padding: "8px 16px",
      borderRadius: "25px",
      border: "none",
      backgroundColor: "#4EA3FF",
      color: "#fff",
      cursor: "pointer",
      fontWeight: 500,
      transition: "background-color 0.3s",
    },
    search: {
      width: "100%",
      padding: "12px 14px",
      borderRadius: "8px",
      border: "1px solid #dcdcdc",
      fontSize: "15px",
      backgroundColor: "#f5f5f5",
      outline: "none",
      marginBottom: "25px",
    },
    grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "20px" },
    card: { background: "#ffffff", border: "1.5px solid #000", borderRadius: "16px", padding: "18px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", textAlign: "center" },
    image: { width: "100%", height: "180px", objectFit: "contain", borderRadius: "10px", marginBottom: "10px" },
    name: { fontSize: "16px", fontWeight: "600", marginBottom: "5px" },
    price: { fontSize: "15px", marginBottom: "10px" },
    button: { padding: "10px", width: "100%", backgroundColor: "#4EA3FF", border: "none", borderRadius: "25px", color: "#fff", cursor: "pointer", fontSize: "14px", fontWeight: "500" },
    error: { color: "red", textAlign: "center", marginTop: "40px" },

    detailButton: {
      marginTop: "10px",
      padding: "10px",
      width: "100%",
      backgroundColor: "#bfd832ff",
      border: "none",
      borderRadius: "20px",
      color: "#fff",
      cursor: "pointer",
      fontSize: "14px",
      fontWeight: "500",
    },
  };

  if (erreur) return <p style={styles.error}>Erreur : {erreur}</p>;

  return (
    <div style={styles.container}>
      {/* Recherche */}
      <input
        type="text"
        placeholder="Rechercher un produit..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
        style={styles.search}
        onFocus={(e) => (e.target.style.borderColor = "#4EA3FF")}
        onBlur={(e) => (e.target.style.borderColor = "#dcdcdc")}
      />

      {/* Header Catalogue */}
      <div style={styles.header}>
        <h2 style={styles.title}>Catalogue</h2>
        <div style={styles.panierContainer}>
          <span style={styles.panierCompteur}>
  🛒 {panier.reduce((total, item) => total + (item.quantite || 1), 0)}
</span>

          <button
            style={styles.boutonPanier}
            onClick={() => navigate("/panier")}
            onMouseEnter={(e) => (e.target.style.backgroundColor = "#3793f5")}
            onMouseLeave={(e) => (e.target.style.backgroundColor = "#4EA3FF")}
          >
            Voir le panier
          </button>
        </div>
      </div>

      {/* Grille des produits */}
      <div style={styles.grid}>
        {produitsFiltres.map((p) => (
          <div key={p._id} style={styles.card}>
            <img src={p.image} alt={p.nom} style={styles.image} />
            <div style={styles.name}>{p.nom}</div>
            <div style={styles.price}>{p.prix} €</div>
            <button
              style={styles.button}
              onClick={() => ajouterAuPanier(p)}
              onMouseEnter={(e) => (e.target.style.backgroundColor = "#3793f5")}
              onMouseLeave={(e) => (e.target.style.backgroundColor = "#4EA3FF")}
            >
              Ajouter au panier
            </button>
            <button
              style={styles.detailButton}
              onClick={() => setProduitDetail(p)}
            >
              Voir le détail
            </button>
          </div>
        ))}
      </div>
      {produitDetail && (
        <DetailProduitCatalogue
          produit={produitDetail}
          onClose={() => setProduitDetail(null)}
        />
      )}
    </div>
  );
}

export default Catalogue;
