{/*import "./Footer.css";*/}

function Footer() {
  const styles = {
    footer: {
      backgroundColor: "#2c3e50",
      color: "white",
      textAlign: "center",
      padding: "15px 0",
      width: "100%",
      fontSize: "0.9rem",
      position: "absolute", // le footer reste en bas
      bottom: 0,
    },
    text: {
      margin: 0,
    },
  };

  return (
    <footer style={styles.footer}>
      <p style={styles.text}>&copy; 2025 MonSiteWeb. Tous droits réservés.</p>
    </footer>
  );
}

export default Footer;