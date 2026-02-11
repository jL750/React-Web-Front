import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "./Context/UserContext.jsx";

function Header() {
  const { user, logout } = useContext(UserContext);

  const styles = {
    header: {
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
    button: {
      background: "none",
      border: "none",
      color: "#f5f5f5",
      cursor: "pointer",
      fontSize: "16px",
      margin: "0 10px",
      fontFamily: "inherit",
    },
  };

  const handleHover = e => e.target.style.color = "#00bcd4";
  const handleLeave = e => e.target.style.color = "#f5f5f5";

  return (
    <header style={styles.header}>
      <div style={styles.headerContainer}>
        <h1 style={styles.title}>Mon Site</h1>
        <nav>
          <Link to="/home" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Accueil</Link>

          {user ? (
            <>
              <Link to="/mon-espace" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Mon espace</Link>
              <button style={styles.button} onClick={logout} onMouseEnter={handleHover} onMouseLeave={handleLeave}>
                Déconnexion
              </button>
            </>
          ) : (
            <>
              <Link to="/connexion" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Connexion</Link>
              <Link to="/inscription" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Inscription</Link>
            </>
          )}

          <Link to="/catalogue" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Catalogue</Link>
          <Link to="/panier" style={styles.navLink} onMouseEnter={handleHover} onMouseLeave={handleLeave}>Panier</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;
