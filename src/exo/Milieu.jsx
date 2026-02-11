function Milieu() {
  const styles = {
    mainContent: {
      padding: "40px 20px",
      backgroundColor: "#f4f4f4",
      textAlign: "center",
      flex: 1, // pour occuper l'espace restant
    },
    contentSection: {
      maxWidth: "600px",
      margin: "0 auto",
      backgroundColor: "white",
      padding: "20px",
      borderRadius: "10px",
      boxShadow: "0 2px 5px rgba(0, 0, 0, 0.1)",
    },
    h2: {
      color: "#333",
      marginBottom: "15px",
    },
    p: {
      color: "#333",
      lineHeight: "1.5",
    },
  };

  return (
    <main style={styles.mainContent}>
      <section style={styles.contentSection}>
        <h2 style={styles.h2}>Contenu principal</h2>
        <p style={styles.p}>
          Ceci est la section principale de la page. Vous pouvez y ajouter du texte, 
          des images ou tout autre contenu.
        </p>
      </section>
    </main>
  );
}

export default Milieu;