import { Link } from "react-router-dom";

function Header() {
  const styles = {
    header: {
      position: "absolute",      // Collé en haut
      top: 0,
      left: 0,
      width: "100%",
      backgroundColor: "#1e1e1e",
      color: "#f5f5f5",
      padding: "15px 20px",
      boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      fontFamily: "'Nunito Sans', sans-serif",
      zIndex: 1000,
    },
    headerContainer: {
      maxWidth: "1000px",
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      fontSize: "20px",
      fontWeight: 600,
      margin: 0,
    },
    navLink: {
      color: "#f5f5f5",
      margin: "0 10px",
      textDecoration: "none",
    },
  };

  // fonction hover simple
  const handleHover = e => e.target.style.color = "#00bcd4";
  const handleLeave = e => e.target.style.color = "#f5f5f5";

  return (
    <header style={styles.header}>
      <div style={styles.headerContainer}>
        <h1 style={styles.title}>Mon Site</h1>
        <nav>
          <a href="#accueil" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Accueil</a>
          <a href="#projets" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Projets</a>
          <a href="#contact" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Contact</a>
        </nav>
      </div>
    </header>
  );
}

export default Header;
