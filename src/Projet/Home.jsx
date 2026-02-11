import React from "react";

function Home() {
  const styles = {
    pageContainer: {
      display: "flex",
      flexDirection: "column",
      minHeight: "80vh",
      fontFamily: "'Poppins', sans-serif",
      backgroundColor: "#f5f5f5",
    },
    contentArea: {
      display: "flex",
      flex: 1,
      padding: "20px",
      gap: "20px",
      justifyContent: "center",
      alignItems: "stretch", // les sidebars s'étirent sur toute la hauteur
    },
    sidebar: {
      width: "180px",
      backgroundColor: "#ffffff",
      borderRadius: "10px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "20px",
      flex: 1, // prend toute la hauteur disponible
    },
    mainContent: {
      flex: 2,
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
    },
    card: {
      backgroundColor: "#ffffff",
      padding: "30px 40px",
      borderRadius: "15px",
      boxShadow: "0 4px 20px rgba(0, 0, 0, 0.1)",
      maxWidth: "500px",
      textAlign: "center",
    },
    title: {
      fontSize: "2rem",
      marginBottom: "15px",
      fontWeight: "600",
      color: "#333",
    },
    text: {
      fontSize: "1rem",
      lineHeight: "1.5",
      marginBottom: "25px",
      color: "#555",
    },
    button: {
      backgroundColor: "#6a4eff",
      color: "#fff",
      border: "none",
      padding: "10px 25px",
      borderRadius: "25px",
      fontSize: "1rem",
      fontWeight: "500",
      cursor: "pointer",
      transition: "all 0.3s ease",
    },
  };

  const handleHover = (e) => (e.target.style.backgroundColor = "#5b3ce6");
  const handleLeave = (e) => (e.target.style.backgroundColor = "#6a4eff");

  return (
    <div style={styles.pageContainer}>
      <div style={styles.contentArea}>
        {/* Sidebar gauche longue */}
        <div style={styles.sidebar}>
          Sidebar gauche
        </div>

        {/* Contenu central */}
        <div style={styles.mainContent}>
          <div style={styles.card}>
            <h1 style={styles.title}>Bienvenue sur Mon Site</h1>
            <p style={styles.text}>
              Explorez nos services, connectez-vous ou inscrivez-vous pour profiter pleinement
              de toutes les fonctionnalités.
            </p>
            <button
              style={styles.button}
              onMouseEnter={handleHover}
              onMouseLeave={handleLeave}
            >
              Découvrir maintenant
            </button>
          </div>
        </div>

        {/* Sidebar droite longue */}
        <div style={styles.sidebar}>
          Sidebar droite
        </div>
      </div>
    </div>
  );
}

export default Home;
