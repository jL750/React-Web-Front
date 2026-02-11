function Footer() {
  const styles = {
    footer: {
      width: "100%",                       // plus de absolute
      backgroundColor: "#1e1e1e",
      color: "#f5f5f5",
      textAlign: "center",
      padding: "15px 0",
      fontFamily: "'Nunito Sans', sans-serif",
      fontSize: "14px",
      boxShadow: "0 -1px 4px rgba(0, 0, 0, 0.2)",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      gap: "20px",
      flexWrap: "wrap",
      marginTop: "auto",   // pousse le footer en bas si le contenu est petit
    },
    footerContent: {
      display: "flex",
      alignItems: "center",
      gap: "15px",
    },
    link: {
      color: "#f5f5f5",
      textDecoration: "none",
      margin: "0 5px",
      transition: "color 0.3s ease",
    },
  };

  // Hover simple
  const handleHover = e => e.target.style.color = "#00bcd4";
  const handleLeave = e => e.target.style.color = "#f5f5f5";

  return (
    <footer style={styles.footer}>
      <div style={styles.footerContent}>
        <p>&copy; 2025 — Tous droits réservés.</p>
        <div>
          <a href="#mentions" style={styles.link} onMouseEnter={handleHover} onMouseLeave={handleLeave}>
            Mentions légales
          </a>
          <a href="#confidentialite" style={styles.link} onMouseEnter={handleHover} onMouseLeave={handleLeave}>
            Confidentialité
          </a>
          <a href="#contact" style={styles.link} onMouseEnter={handleHover} onMouseLeave={handleLeave}>
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
